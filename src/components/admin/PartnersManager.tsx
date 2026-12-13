import { useState } from "react";
import { supabase, type Partner } from "@/lib/supabase";
import {
    DEFAULT_PARTNERS,
    PARTNER_HEIGHT_OPTIONS,
    getPartnerHeightClass,
    isValidPartnerLogoUrl,
    normalizePartnerWebsiteUrl,
} from "@/lib/partners";
import { useToast } from "@/hooks/use-toast";
import {
    Plus,
    Pencil,
    Trash2,
    Eye,
    EyeOff,
    Upload,
    Link2,
    ImageIcon,
    Loader2,
    Save,
    ExternalLink,
    ArrowUp,
    ArrowDown,
    Sparkles,
    AlertTriangle,
} from "lucide-react";

interface PartnersManagerProps {
    partners: Partner[];
    loading: boolean;
    loadError: string | null;
    onRefresh: () => Promise<void>;
}

const emptyPartnerForm = (nextOrder: number): Partial<Partner> => ({
    name: "",
    logo_url: "",
    website_url: "",
    height_class: "h-16",
    display_order: nextOrder,
    is_active: true,
});

export const PartnersManager = ({
    partners,
    loading,
    loadError,
    onRefresh,
}: PartnersManagerProps) => {
    const { toast } = useToast();
    const [editingPartner, setEditingPartner] = useState<Partial<Partner> | null>(null);
    const [logoInputMode, setLogoInputMode] = useState<"upload" | "url">("upload");
    const [uploadingLogo, setUploadingLogo] = useState(false);
    const [saving, setSaving] = useState(false);
    const [importingDefaults, setImportingDefaults] = useState(false);

    const nextDisplayOrder =
        partners.length > 0
            ? Math.max(...partners.map((p) => p.display_order || 0)) + 1
            : 1;

    const handleLogoUpload = async (file: File) => {
        if (!file) return;
        const maxSize = 5 * 1024 * 1024;
        if (file.size > maxSize) {
            toast({
                variant: "destructive",
                title: "Fichier trop volumineux",
                description: "Max 5 Mo autorisé.",
            });
            return;
        }

        setUploadingLogo(true);
        const ext = file.name.split(".").pop()?.toLowerCase() || "png";
        const fileName = `partners/${Date.now()}-${Math.random().toString(36).slice(2)}.${ext}`;

        const { error: uploadError } = await supabase.storage
            .from("blog-images")
            .upload(fileName, file, { upsert: false, contentType: file.type });

        if (uploadError) {
            toast({
                variant: "destructive",
                title: "Erreur upload",
                description: uploadError.message,
            });
            setUploadingLogo(false);
            return;
        }

        const { data: urlData } = supabase.storage.from("blog-images").getPublicUrl(fileName);
        setEditingPartner((prev) => (prev ? { ...prev, logo_url: urlData.publicUrl } : prev));
        toast({
            title: "Logo uploadé !",
            description: "Le logo a été enregistré avec succès.",
        });
        setUploadingLogo(false);
    };

    const handleSavePartner = async () => {
        if (!editingPartner) return;

        const trimmedName = editingPartner.name?.trim() || "";
        const trimmedLogo = editingPartner.logo_url?.trim() || "";
        const normalizedWebsite = normalizePartnerWebsiteUrl(editingPartner.website_url || "");

        if (!trimmedName || !trimmedLogo) {
            toast({
                variant: "destructive",
                title: "Champs requis",
                description: "Veuillez renseigner le nom et le logo du partenaire.",
            });
            return;
        }

        if (!isValidPartnerLogoUrl(trimmedLogo)) {
            toast({
                variant: "destructive",
                title: "URL du logo invalide",
                description: "Utilisez une URL https://, http:// ou un chemin local /partners/...",
            });
            return;
        }

        if (normalizedWebsite === null) {
            toast({
                variant: "destructive",
                title: "URL du site invalide",
                description: "Le site web doit commencer par https:// ou http://.",
            });
            return;
        }

        setSaving(true);
        const payload = {
            name: trimmedName,
            logo_url: trimmedLogo,
            website_url: normalizedWebsite,
            height_class: editingPartner.height_class || "h-16",
            display_order: Number(editingPartner.display_order) || 0,
            is_active: editingPartner.is_active ?? true,
        };

        const { error } = editingPartner.id
            ? await supabase.from("partners").update(payload).eq("id", editingPartner.id)
            : await supabase.from("partners").insert([payload]);

        setSaving(false);

        if (error) {
            toast({ variant: "destructive", title: "Erreur", description: error.message });
            return;
        }

        toast({
            title: editingPartner.id ? "Partenaire mis à jour" : "Partenaire ajouté",
        });
        setEditingPartner(null);
        await onRefresh();
    };

    const handleToggleActive = async (partner: Partner) => {
        const { error } = await supabase
            .from("partners")
            .update({ is_active: !partner.is_active })
            .eq("id", partner.id);

        if (error) {
            toast({ variant: "destructive", title: "Erreur", description: error.message });
            return;
        }

        toast({
            title: !partner.is_active ? "Partenaire affiché sur le site" : "Partenaire masqué",
        });
        await onRefresh();
    };

    const handleDeletePartner = async (partner: Partner) => {
        if (!confirm(`Supprimer le partenaire "${partner.name}" ?`)) return;
        const { error } = await supabase.from("partners").delete().eq("id", partner.id);

        if (error) {
            toast({ variant: "destructive", title: "Erreur", description: error.message });
            return;
        }

        toast({ title: "Partenaire supprimé" });
        await onRefresh();
    };

    const handleMovePartner = async (index: number, direction: -1 | 1) => {
        const targetIndex = index + direction;
        if (targetIndex < 0 || targetIndex >= partners.length) return;

        const current = partners[index];
        const target = partners[targetIndex];

        const currentOrder = current.display_order;
        const targetOrder = target.display_order === currentOrder ? currentOrder + direction : target.display_order;

        const [{ error: errA }, { error: errB }] = await Promise.all([
            supabase.from("partners").update({ display_order: targetOrder }).eq("id", current.id),
            supabase.from("partners").update({ display_order: currentOrder }).eq("id", target.id),
        ]);

        if (errA || errB) {
            toast({
                variant: "destructive",
                title: "Erreur de réorganisation",
                description: (errA || errB)?.message,
            });
            return;
        }

        await onRefresh();
    };

    const handleImportDefaults = async () => {
        setImportingDefaults(true);
        const { error } = await supabase.from("partners").insert(DEFAULT_PARTNERS);
        setImportingDefaults(false);

        if (error) {
            toast({ variant: "destructive", title: "Erreur import", description: error.message });
            return;
        }

        toast({
            title: "Partenaires importés !",
            description: `${DEFAULT_PARTNERS.length} logos existants ont été ajoutés à la base.`,
        });
        await onRefresh();
    };

    const startCreate = () => {
        setLogoInputMode("upload");
        setEditingPartner(emptyPartnerForm(nextDisplayOrder));
    };

    const startEdit = (partner: Partner) => {
        setLogoInputMode(partner.logo_url.startsWith("/") ? "url" : "upload");
        setEditingPartner({ ...partner });
    };

    return (
        <div className="flex flex-col h-full">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-10">
                <div>
                    <h1 className="text-3xl font-black text-[#0a1a0f] tracking-tight">
                        Logos des Partenaires
                    </h1>
                    <p className="text-gray-500 mt-1 font-medium">
                        {partners.filter((p) => p.is_active).length} actif
                        {partners.filter((p) => p.is_active).length > 1 ? "s" : ""} sur{" "}
                        {partners.length} enregistré{partners.length > 1 ? "s" : ""}
                    </p>
                </div>
                {!editingPartner && !loadError && (
                    <button
                        onClick={startCreate}
                        className="inline-flex items-center justify-center gap-2 bg-[#1e6641] hover:bg-[#164d31] text-white px-6 py-3.5 rounded-2xl font-bold shadow-lg shadow-[#1e6641]/10 transition-all hover:-translate-y-0.5"
                    >
                        <Plus className="w-5 h-5" />
                        Nouveau partenaire
                    </button>
                )}
            </div>

            {loadError ? (
                <div className="bg-amber-50 border border-amber-200 rounded-[32px] p-8 text-amber-900">
                    <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-amber-100 flex items-center justify-center flex-shrink-0">
                            <AlertTriangle className="w-6 h-6 text-amber-700" />
                        </div>
                        <div>
                            <h3 className="text-lg font-bold mb-1">Table `partners` non disponible</h3>
                            <p className="text-sm text-amber-800 mb-3">
                                Exécutez le script SQL dans <code className="bg-amber-100 px-1.5 py-0.5 rounded">supabase/schema.sql</code> sur votre projet Supabase pour activer la gestion des partenaires.
                            </p>
                            <p className="text-xs font-mono text-amber-700">{loadError}</p>
                        </div>
                    </div>
                </div>
            ) : editingPartner ? (
                <div className="bg-white rounded-[32px] border border-gray-100 p-8 shadow-sm">
                    <h2 className="text-xl font-bold mb-6 text-[#0a1a0f]">
                        {editingPartner.id ? "Modifier le partenaire" : "Ajouter un partenaire"}
                    </h2>

                    <div className="grid md:grid-cols-2 gap-6 mb-8">
                        <div className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700">
                                    Nom du partenaire *
                                </label>
                                <input
                                    type="text"
                                    value={editingPartner.name || ""}
                                    onChange={(e) =>
                                        setEditingPartner({ ...editingPartner, name: e.target.value })
                                    }
                                    placeholder="ex: Advans Côte d'Ivoire"
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1e6641]/20 focus:border-[#1e6641]"
                                />
                            </div>

                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-700">
                                    Site web (optionnel)
                                </label>
                                <input
                                    type="url"
                                    value={editingPartner.website_url || ""}
                                    onChange={(e) =>
                                        setEditingPartner({
                                            ...editingPartner,
                                            website_url: e.target.value,
                                        })
                                    }
                                    placeholder="https://partenaire.com"
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1e6641]/20 focus:border-[#1e6641]"
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700">
                                        Taille du logo
                                    </label>
                                    <select
                                        value={editingPartner.height_class || "h-16"}
                                        onChange={(e) =>
                                            setEditingPartner({
                                                ...editingPartner,
                                                height_class: e.target.value,
                                            })
                                        }
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1e6641]/20 focus:border-[#1e6641]"
                                    >
                                        {PARTNER_HEIGHT_OPTIONS.map((opt) => (
                                            <option key={opt.value} value={opt.value}>
                                                {opt.label}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-bold text-gray-700">
                                        Ordre d'affichage
                                    </label>
                                    <input
                                        type="number"
                                        min={0}
                                        value={editingPartner.display_order ?? 0}
                                        onChange={(e) =>
                                            setEditingPartner({
                                                ...editingPartner,
                                                display_order: Number(e.target.value),
                                            })
                                        }
                                        className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1e6641]/20 focus:border-[#1e6641]"
                                    />
                                </div>
                            </div>

                            <label className="flex items-center gap-3 cursor-pointer select-none pt-1">
                                <input
                                    type="checkbox"
                                    checked={editingPartner.is_active ?? true}
                                    onChange={(e) =>
                                        setEditingPartner({
                                            ...editingPartner,
                                            is_active: e.target.checked,
                                        })
                                    }
                                    className="w-4 h-4 accent-[#1e6641] rounded"
                                />
                                <span className="text-sm font-semibold text-gray-700">
                                    Afficher ce logo sur la page d'accueil
                                </span>
                            </label>
                        </div>

                        <div className="space-y-3">
                            <label className="text-sm font-bold text-gray-700 block">
                                Logo du partenaire *
                            </label>

                            <div className="flex gap-1 bg-gray-100 rounded-xl p-1 w-fit">
                                <button
                                    type="button"
                                    onClick={() => setLogoInputMode("upload")}
                                    className={`flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-sm font-semibold transition-all ${
                                        logoInputMode === "upload"
                                            ? "bg-white text-[#1e6641] shadow-sm"
                                            : "text-gray-500 hover:text-gray-700"
                                    }`}
                                >
                                    <Upload className="w-3.5 h-3.5" />
                                    Uploader
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setLogoInputMode("url")}
                                    className={`flex items-center gap-1.5 px-4 py-1.5 rounded-lg text-sm font-semibold transition-all ${
                                        logoInputMode === "url"
                                            ? "bg-white text-[#1e6641] shadow-sm"
                                            : "text-gray-500 hover:text-gray-700"
                                    }`}
                                >
                                    <Link2 className="w-3.5 h-3.5" />
                                    URL
                                </button>
                            </div>

                            {logoInputMode === "upload" ? (
                                <label
                                    className={`flex flex-col items-center justify-center w-full border-2 border-dashed rounded-xl cursor-pointer transition-all ${
                                        uploadingLogo
                                            ? "border-[#1e6641]/40 bg-[#e8f5ee]/30"
                                            : "border-gray-200 hover:border-[#1e6641] hover:bg-[#e8f5ee]/20"
                                    }`}
                                >
                                    <div className="py-7 px-4 text-center">
                                        {uploadingLogo ? (
                                            <>
                                                <Loader2 className="w-8 h-8 mx-auto mb-2 text-[#1e6641] animate-spin" />
                                                <p className="text-sm text-gray-500">
                                                    Upload en cours...
                                                </p>
                                            </>
                                        ) : (
                                            <>
                                                <ImageIcon className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                                                <p className="text-sm font-semibold text-gray-600">
                                                    Cliquez pour choisir un logo
                                                </p>
                                                <p className="text-xs text-gray-400 mt-1">
                                                    PNG, JPG, WebP, SVG — max 5 Mo
                                                </p>
                                            </>
                                        )}
                                    </div>
                                    <input
                                        type="file"
                                        accept="image/png,image/jpeg,image/webp,image/gif,image/svg+xml"
                                        className="hidden"
                                        disabled={uploadingLogo}
                                        onChange={(e) => {
                                            const file = e.target.files?.[0];
                                            if (file) handleLogoUpload(file);
                                        }}
                                    />
                                </label>
                            ) : (
                                <input
                                    type="text"
                                    value={editingPartner.logo_url || ""}
                                    onChange={(e) =>
                                        setEditingPartner({
                                            ...editingPartner,
                                            logo_url: e.target.value,
                                        })
                                    }
                                    placeholder="https://... ou /partners/logo.png"
                                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#1e6641]/20 focus:border-[#1e6641]"
                                />
                            )}

                            {editingPartner.logo_url && (
                                <div className="mt-3 p-6 rounded-2xl border border-gray-100 bg-gray-50 flex flex-col items-center justify-center min-h-[120px]">
                                    <p className="text-[10px] font-bold uppercase tracking-widest text-gray-400 mb-3">
                                        Aperçu sur le site
                                    </p>
                                    <img
                                        src={editingPartner.logo_url}
                                        alt={editingPartner.name || "Aperçu logo"}
                                        className={`${getPartnerHeightClass(
                                            editingPartner.height_class
                                        )} object-contain`}
                                    />
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="flex justify-end gap-3">
                        <button
                            type="button"
                            onClick={() => setEditingPartner(null)}
                            className="px-6 py-3 rounded-xl font-bold text-gray-500 hover:bg-gray-100 transition-colors"
                        >
                            Annuler
                        </button>
                        <button
                            type="button"
                            onClick={handleSavePartner}
                            disabled={saving || uploadingLogo}
                            className="px-6 py-3 rounded-xl font-bold bg-[#1e6641] text-white hover:bg-[#164d31] transition-colors flex items-center gap-2 disabled:opacity-50"
                        >
                            {saving ? (
                                <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                                <Save className="w-4 h-4" />
                            )}
                            Enregistrer
                        </button>
                    </div>
                </div>
            ) : loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-pulse">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="h-44 bg-gray-100 rounded-3xl" />
                    ))}
                </div>
            ) : partners.length === 0 ? (
                <div className="bg-white rounded-[40px] border border-gray-100 py-20 px-6 text-center">
                    <div className="w-20 h-20 bg-gray-50 rounded-3xl flex items-center justify-center mx-auto mb-6 text-gray-300">
                        <ImageIcon className="w-10 h-10" />
                    </div>
                    <h3 className="text-xl font-bold text-[#0a1a0f] mb-2">
                        Aucun partenaire enregistré en base
                    </h3>
                    <p className="text-gray-400 mb-8 max-w-md mx-auto text-sm">
                        Les 7 logos par défaut restent affichés sur le site tant que la liste est vide. Importez-les pour les modifier ou ajoutez directement un nouveau partenaire.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3">
                        <button
                            type="button"
                            onClick={handleImportDefaults}
                            disabled={importingDefaults}
                            className="inline-flex items-center gap-2 bg-[#e8f5ee] text-[#1e6641] hover:bg-[#d7eee2] px-5 py-3 rounded-2xl font-bold transition-colors disabled:opacity-50"
                        >
                            {importingDefaults ? (
                                <Loader2 className="w-4 h-4 animate-spin" />
                            ) : (
                                <Sparkles className="w-4 h-4" />
                            )}
                            Importer les 7 logos actuels
                        </button>
                        <button
                            type="button"
                            onClick={startCreate}
                            className="inline-flex items-center gap-2 bg-[#1e6641] text-white hover:bg-[#164d31] px-5 py-3 rounded-2xl font-bold transition-colors"
                        >
                            <Plus className="w-4 h-4" />
                            Ajouter un partenaire
                        </button>
                    </div>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                    {partners.map((partner, index) => (
                        <div
                            key={partner.id}
                            className={`bg-white rounded-[32px] border p-5 shadow-sm transition-all flex flex-col ${
                                partner.is_active
                                    ? "border-gray-100 hover:shadow-lg hover:shadow-[#1e6641]/5"
                                    : "border-gray-100 opacity-60"
                            }`}
                        >
                            <div className="h-32 rounded-[24px] bg-gray-50 border border-gray-100 flex items-center justify-center p-4 mb-4 relative">
                                <img
                                    src={partner.logo_url}
                                    alt={partner.name}
                                    className={`${getPartnerHeightClass(
                                        partner.height_class
                                    )} max-h-24 object-contain`}
                                />
                                <span className="absolute top-3 left-3 bg-white text-gray-500 text-[10px] font-black px-2.5 py-1 rounded-full border border-gray-100">
                                    #{partner.display_order}
                                </span>
                                <span
                                    className={`absolute top-3 right-3 text-[10px] font-black uppercase tracking-wider px-2.5 py-1 rounded-full ${
                                        partner.is_active
                                            ? "bg-[#e8f5ee] text-[#1e6641]"
                                            : "bg-gray-200 text-gray-600"
                                    }`}
                                >
                                    {partner.is_active ? "Visible" : "Masqué"}
                                </span>
                            </div>

                            <div className="px-1 flex-1 flex flex-col justify-between">
                                <div className="mb-4">
                                    <h3 className="font-bold text-lg text-[#0a1a0f] line-clamp-1">
                                        {partner.name}
                                    </h3>
                                    {partner.website_url ? (
                                        <a
                                            href={partner.website_url}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="inline-flex items-center gap-1 text-xs text-[#1e6641] hover:underline mt-1 truncate max-w-full"
                                        >
                                            <ExternalLink className="w-3 h-3 flex-shrink-0" />
                                            <span className="truncate">{partner.website_url}</span>
                                        </a>
                                    ) : (
                                        <p className="text-xs text-gray-400 mt-1">
                                            Aucun lien externe
                                        </p>
                                    )}
                                </div>

                                <div className="flex items-center justify-between gap-2 border-t border-gray-50 pt-4">
                                    <div className="flex gap-1.5">
                                        <button
                                            type="button"
                                            onClick={() => handleToggleActive(partner)}
                                            title={partner.is_active ? "Masquer" : "Afficher"}
                                            className="w-9 h-9 flex items-center justify-center rounded-xl bg-gray-50 text-gray-500 hover:bg-[#e8f5ee] hover:text-[#1e6641] transition-all"
                                        >
                                            {partner.is_active ? (
                                                <EyeOff className="w-4 h-4" />
                                            ) : (
                                                <Eye className="w-4 h-4" />
                                            )}
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => startEdit(partner)}
                                            title="Modifier"
                                            className="w-9 h-9 flex items-center justify-center rounded-xl bg-gray-50 text-gray-500 hover:bg-blue-50 hover:text-blue-600 transition-all"
                                        >
                                            <Pencil className="w-4 h-4" />
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => handleDeletePartner(partner)}
                                            title="Supprimer"
                                            className="w-9 h-9 flex items-center justify-center rounded-xl bg-gray-50 text-gray-500 hover:bg-red-50 hover:text-red-600 transition-all"
                                        >
                                            <Trash2 className="w-4 h-4" />
                                        </button>
                                    </div>

                                    <div className="flex gap-1">
                                        <button
                                            type="button"
                                            disabled={index === 0}
                                            onClick={() => handleMovePartner(index, -1)}
                                            title="Monter"
                                            className="w-8 h-8 flex items-center justify-center rounded-lg bg-gray-50 text-gray-500 hover:bg-gray-100 disabled:opacity-30 transition-all"
                                        >
                                            <ArrowUp className="w-3.5 h-3.5" />
                                        </button>
                                        <button
                                            type="button"
                                            disabled={index === partners.length - 1}
                                            onClick={() => handleMovePartner(index, 1)}
                                            title="Descendre"
                                            className="w-8 h-8 flex items-center justify-center rounded-lg bg-gray-50 text-gray-500 hover:bg-gray-100 disabled:opacity-30 transition-all"
                                        >
                                            <ArrowDown className="w-3.5 h-3.5" />
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};
