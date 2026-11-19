"use client";
import { useEffect, useMemo, useState, useRef } from "react";
import {
  ArrowLeft,
  Eye,
  Globe,
  Loader2,
  Package,
  Pencil,
  Phone,
  Store,
  Trash2,
  UserX,
  X,
  CreditCard,
  Banknote,
  Mail,
    KeyRound,
  Download,//for QR Download by aditya salokhe
} from "lucide-react";
import toast from "react-hot-toast";
import { jsPDF } from "jspdf";
import QRCode from "qrcode";//for QR Code Generation  by aditya salokhe
import { toBlob } from "html-to-image"; //for QR Code Generation  by aditya salokhe

const INPUT_CLASS =
  "w-full px-3 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 outline-none focus:border-blue-500 focus:bg-white focus:ring-2 focus:ring-blue-500/10 transition-colors";


//for QR Code Download in Busines Section by aditya salokhe
const BRAND = "#3956BC";

const STANDEE = {
  width: 600,
  height: 840,
  exportWidth: 1500,
  exportHeight: 2100,
};

function getBusinessGatewayUrl(biz) {
  if (!biz) return "";
  if (biz.reviewUrl || biz.gatewayUrl) {
    return String(biz.reviewUrl || biz.gatewayUrl).trim();
  }
  const token =
    biz.reviewToken ||
    biz.review_token ||
    biz.reviewSlug ||
    biz.slug ||
    "";
  if (!token) return "";

  const origin =
    typeof window !== "undefined" && window.location?.origin
      ? window.location.origin.replace(/\/+$/, "")
      : "";

  return origin ? `${origin}/review/${token}` : `/review/${token}`;
}

async function createHighQualityQrDataUrl(value, color = "#0F172A") {
  if (!value) throw new Error("Review URL is missing.");
  return QRCode.toDataURL(value, {
    errorCorrectionLevel: "H",
    width: 1400,
    margin: 5,
    color: {
      dark: color || "#0F172A",
      light: "#FFFFFF",
    },
  });
}

function waitForImages(root, timeoutMs = 12000) {
  const images = Array.from(root?.querySelectorAll("img") || []);
  if (!images.length) return Promise.resolve();

  return Promise.all(
    images.map(
      (img) =>
        new Promise((resolve) => {
          if (img.complete && img.naturalWidth > 0) {
            resolve();
            return;
          }
          let done = false;
          const finish = () => {
            if (done) return;
            done = true;
            img.removeEventListener("load", finish);
            img.removeEventListener("error", finish);
            resolve();
          };
          img.addEventListener("load", finish, { once: true });
          img.addEventListener("error", finish, { once: true });
          window.setTimeout(finish, timeoutMs);
        })
    )
  );
}

function StandeeCanvas({ businessName, gatewayUrl, exportQrDataUrl = "", innerRef }) {
  const qrSize = 390;

  return (
    <div
      ref={innerRef}
      style={{
        width: `${STANDEE.width}px`,
        height: `${STANDEE.height}px`,
        position: "relative",
        overflow: "hidden",
        boxSizing: "border-box",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        background: "linear-gradient(150deg,#F2F6FF 0%,#FFFFFF 74%)",
        color: "#0F172A",
        border: "1px solid #D7E3FF",
        padding: "20px 30px 74px",
        fontFamily: "Manrope, Inter, system-ui, sans-serif",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "6px",
          background:
            "linear-gradient(90deg,#4285F4 0%,#EA4335 33%,#FBBC04 66%,#34A853 100%)",
        }}
      />

      <img
        src="/Google_review.png"
        alt="Google Review"
        style={{ width: "190px", height: "120px", objectFit: "contain" }}
        draggable={false}
      />

      <div
        style={{
          width: "100%",
          marginTop: "8px",
          textAlign: "center",
          color: "#0F172A",
          fontSize: "42px",
          lineHeight: "1.1",
          fontWeight: 600,
          letterSpacing: "-0.04em",
          whiteSpace: "nowrap",
          overflow: "hidden",
          textOverflow: "ellipsis",
        }}
      >
        {businessName || "Your Business"}
      </div>

      <div
        style={{
          maxWidth: "96%",
          margin: "8px auto 0",
          textAlign: "center",
          fontSize: "18px",
          lineHeight: "1.3",
          fontWeight: 500,
        }}
      >
        Review us on Google
      </div>

      <div style={{ display: "flex", gap: "6px", marginTop: "12px" }}>
        {[0, 1, 2, 3, 4].map((i) => (
          <span
            key={i}
            style={{ color: "#FFB000", fontSize: "26px", lineHeight: "1" }}
          >
            ★
          </span>
        ))}
      </div>

      <div
        style={{
          maxWidth: "90%",
          margin: "12px auto 0",
          textAlign: "center",
          color: "#5B6B83",
          fontSize: "15px",
          lineHeight: "1.4",
        }}
      >
        Your feedback helps our business grow.
      </div>

      <div
        style={{
          display: "inline-flex",
          justifyContent: "center",
          alignItems: "center",
          margin: "6px auto 0",
          padding: "1px",
          background: "#FFFFFF",
          border: "1px solid #D7E3FF",
          borderRadius: "6px",
          boxShadow: "0 10px 24px rgba(15, 23, 42, 0.08)",
        }}
      >
        <div
          style={{
            position: "relative",
            width: qrSize,
            height: qrSize,
            background: "#FFFFFF",
            flexShrink: 0,
          }}
        >
          {exportQrDataUrl && (
            <img
              src={exportQrDataUrl}
              alt="QR Code"
              style={{
                display: "block",
                width: "100%",
                height: "100%",
                objectFit: "contain",
              }}
              draggable={false}
            />
          )}

          {gatewayUrl && (
            <div
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                transform: "translate(-50%, -50%)",
                width: Math.max(42, qrSize * 0.13),
                height: Math.max(42, qrSize * 0.13),
                border: "5px solid white",
                borderRadius: "18%",
                background: "#FFFFFF",
                boxShadow: "0 4px 14px rgba(15,23,42,.12)",
                display: "grid",
                placeItems: "center",
              }}
            >
              <img
                src="/Google_review.png"
                alt=""
                style={{ width: "78%", height: "78%", objectFit: "contain" }}
                draggable={false}
              />
            </div>
          )}
        </div>
      </div>

      <div
        style={{
          marginTop: "10px",
          padding: "11px 26px",
          minWidth: "170px",
          borderRadius: "999px",
          background: BRAND,
          color: "#fffffe",
          fontSize: "15px",
          lineHeight: "1",
          fontWeight: 600,
          textAlign: "center",
        }}
      >
        Scan to share your Review
      </div>

      <div
        style={{
          marginTop: "9px",
          color: "#5B6B83",
          fontSize: "10px",
          fontWeight: 500,
          lineHeight: "1",
        }}
      >
        1. Scan • 2. Rate • 3. Share
      </div>

      <div
        style={{
          position: "absolute",
          left: "10px",
          right: "10px",
          bottom: "12px",
          paddingTop: "8px",
          borderTop: "1px solid #D7E3FF",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          gap: "2px",
        }}
      >
        <span style={{ color: "#5B6B83", fontSize: "8px", lineHeight: "1" }}>
          Powered by
        </span>
        <img
          src="/whitebglogo.png"
          alt="BrandSync"
          style={{ width: "105px", height: "18px", objectFit: "contain" }}
          draggable={false}
        />
      </div>
    </div>
  );
}
//for Qr Code Generation in Business Section by aditya salokhe
const normalizeDate = (value) => {
  if (!value) return "";
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value)) {
    return value;
  }

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";

  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const addBillingCycle = (
  dateString,
  cycle
) => {
  if (!dateString) return "";

  const [
    year,
    month,
    day,
  ] = dateString
    .split("-")
    .map(Number);

  if (
    !year ||
    !month ||
    !day
  ) {
    return "";
  }

  const result = new Date(
    year,
    month - 1,
    day
  );

  const normalizedCycle =
    String(
      cycle || ""
    ).toLowerCase();

  if (
    normalizedCycle ===
    "test"
  ) {
    return dateString;
  }

  if (
    normalizedCycle ===
    "halfyearly"
  ) {
    result.setMonth(
      result.getMonth() + 6
    );
  } else if (
    normalizedCycle ===
    "yearly"
  ) {
    result.setFullYear(
      result.getFullYear() + 1
    );
  } else if (
    normalizedCycle ===
    "biennial"
  ) {
    result.setFullYear(
      result.getFullYear() + 2
    );
  } else if (
    normalizedCycle ===
    "triennial"
  ) {
    result.setFullYear(
      result.getFullYear() + 3
    );
  }

  return normalizeDate(
    result
  );
};


const calculateTestEndDate = (
  startDate,
  days
) => {
  if (
    !startDate ||
    !days
  ) {
    return "";
  }

  const result =
    new Date(
      `${startDate}T00:00:00`
    );

  result.setDate(
    result.getDate() +
      Number(days)
  );

  return normalizeDate(
    result
  );
};

const updateStart = (
  start
) => {
  setData((prev) => {
    const gateway =
      normalizeGateway(
        prev.paymentGateway
      );

    const endDate =
      gateway ===
        "TEST_MODE"
        ? calculateTestEndDate(
            start,
            prev.testAccessDays ||
              3
          )
        : addBillingCycle(
            start,
            prev.billingCycle
          );

    return {
      ...prev,
      currentPeriodStart:
        start,
      currentPeriodEnd:
        endDate,
    };
  });
};



const formatDate = (value) => {
  if (!value) return "Not provided";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Not provided";

  return date.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

const formatDateTime = (value) => {
  if (!value) return "Not provided";

  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "Not provided";

  return date.toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

const formatMoney = (value) => {
  if (value === null || value === undefined || value === "") {
    return "Not provided";
  }

  const amount = Number(value);

  if (!Number.isFinite(amount)) {
    return "Not provided";
  }

  return `₹${amount.toLocaleString("en-IN", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}`;
};

const normalizePaymentAmount = (value) => {
  if (value === null || value === undefined || value === "") {
    return null;
  }

  const amount = Number(value);

  if (!Number.isFinite(amount)) {
    return null;
  }

  /*
   * Handles APIs that return paise instead of rupees.
   * Example:
   * 49900 -> 499
   */
  return amount > 100000 ? Math.round(amount / 100) : amount;
};

const humanCycle = (cycle) => {
  const value = String(cycle || "").toLowerCase();

  if (value === "quarterly") return "Quarterly";
  if (value === "halfyearly") return "Half-Yearly";
  if (value === "yearly") return "Yearly";

  return "Monthly";
};

const normalizeGateway = (gateway) => {
  const value = String(gateway || "").toUpperCase();

  if (value.includes("CASH")) return "CASH_MODE";
  if (value.includes("RAZOR")) return "RAZORPAY";
  if (value.includes("TEST")) return "TEST_MODE";
  if (value === "ONLINE") return "RAZORPAY";

  return value || null;
};

export default function BusinessSection() {
  const [businesses, setBusinesses] = useState([]);
  const [loading, setLoading] = useState(true);

  const [selectedBusiness, setSelectedBusiness] = useState(null);
  const [originalBusiness, setOriginalBusiness] = useState(null);

  const [editFormData, setEditFormData] = useState({});
  const [isEditMode, setIsEditMode] = useState(false);

  const [actionLoading, setActionLoading] = useState(false);
  const [logoError, setLogoError] = useState(false);
  const [editLogoError, setEditLogoError] = useState(false);

  const [deactivatingBusiness, setDeactivatingBusiness] = useState(null);
  const [deactivateLoading, setDeactivateLoading] = useState(false);

  const [deletingBusiness, setDeletingBusiness] = useState(null);
  const [adminPassword, setAdminPassword] = useState("");
  const [deleteLoading, setDeleteLoading] = useState(false);

  const [isPasswordModalOpen, setIsPasswordModalOpen] = useState(false);
  const [confirmPassword, setConfirmPassword] = useState("");
  const [confirmLoading, setConfirmLoading] = useState(false);
  const [passwordError, setPasswordError] = useState("");

const [newOwnerPassword, setNewOwnerPassword] = useState("");
const [resettingOwnerPassword, setResettingOwnerPassword] =
  useState(false);

  const [cashBusiness, setCashBusiness] = useState(null);
const [cashLoading, setCashLoading] = useState(false);

const [cashForm, setCashForm] = useState({
  planName: "smart",
  billingCycle: "halfyearly",
  amount: "",
  startDate: new Date().toISOString().split("T")[0],
  note: "",
});


//for QR Generation in Business Section by aditya salokhe
const [qrDownloading, setQrDownloading] = useState(false);
const [exportQrDataUrl, setExportQrDataUrl] = useState("");
const standeeExportRef = useRef(null);

const selectedGatewayUrl = useMemo(
  () => getBusinessGatewayUrl(selectedBusiness),
  [selectedBusiness]
);

useEffect(() => {
  let cancelled = false;

  async function buildQr() {
    if (!selectedGatewayUrl) {
      setExportQrDataUrl("");
      return;
    }
    try {
      const url = await createHighQualityQrDataUrl(
        selectedGatewayUrl,
        "#0F172A"
      );
      if (!cancelled) setExportQrDataUrl(url);
    } catch (err) {
      console.error("QR generation error:", err);
      if (!cancelled) setExportQrDataUrl("");
    }
  }

  buildQr();
  return () => {
    cancelled = true;
  };
}, [selectedGatewayUrl]);

const handleDownloadBusinessQr = async (biz) => {
  if (qrDownloading || !biz) return;

  const targetUrl = getBusinessGatewayUrl(biz);
  if (!targetUrl) {
    toast.error("Review link is not available for this business.");
    return;
  }

  const exportElement = standeeExportRef.current;
  if (!exportElement) {
    toast.error("Standee export is not ready yet.");
    return;
  }

  setQrDownloading(true);
  const toastId = toast.loading("Preparing 5 × 7 in QR standee...");

  try {
    const qrDataUrl =
      exportQrDataUrl ||
      (await createHighQualityQrDataUrl(targetUrl, "#0F172A"));

    setExportQrDataUrl(qrDataUrl);

    if (document.fonts?.ready) {
      try {
        await document.fonts.ready;
      } catch {}
    }

    await waitForImages(exportElement);

    await new Promise((resolve) => {
      requestAnimationFrame(() => {
        requestAnimationFrame(() => resolve());
      });
    });

    exportElement.style.width = `${STANDEE.width}px`;
    exportElement.style.height = `${STANDEE.height}px`;

    const blob = await toBlob(exportElement, {
      cacheBust: true,
      backgroundColor: "#F3F7FF",
      width: STANDEE.width,
      height: STANDEE.height,
      canvasWidth: STANDEE.exportWidth,
      canvasHeight: STANDEE.exportHeight,
      pixelRatio: 1,
      style: {
        transform: "none",
        transformOrigin: "top left",
        margin: "0",
        left: "0",
        top: "0",
      },
    });

    if (!blob || blob.size === 0) {
      throw new Error("PNG generation failed.");
    }

    const safeName = String(biz.businessName || "business")
      .trim()
      .replace(/[^a-z0-9]+/gi, "_")
      .replace(/^_+|_+$/g, "");

    const fileName = `${safeName || "business"}_google_review_standee_5x7.png`;
    const objectUrl = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = objectUrl;
    link.download = fileName;
    link.style.display = "none";
    document.body.appendChild(link);
    link.click();
    link.remove();

    window.setTimeout(() => {
      URL.revokeObjectURL(objectUrl);
    }, 2000);

    toast.success("QR standee downloaded", { id: toastId });
  } catch (err) {
    console.error("STANDEE_EXPORT_ERROR:", err);
    toast.error(err?.message || "Unable to download QR standee.", {
      id: toastId,
    });
  } finally {
    setQrDownloading(false);
  }
};
//for QR Generation in Business Section by aditya salokhe
  const fetchBusinesses = async () => {
    setLoading(true);

    try {
      const response = await fetch("/api/admin/get-all-businesses", {
        method: "GET",
        cache: "no-store",
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data?.message || "Failed to load businesses");
      }

      const normalized = Array.isArray(data)
        ? data.map(normalizeBusiness)
        : [];

      setBusinesses(normalized);
    } catch (error) {
      console.error("Business list error:", error);

      toast.error(error.message || "Failed to load businesses");

      setBusinesses([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBusinesses();
  }, []);

  useEffect(() => {
    setLogoError(false);
  }, [selectedBusiness?.id]);

  useEffect(() => {
    setEditLogoError(false);
  }, [editFormData.logoUrl]);

  function normalizeBusiness(biz) {
    const paymentAmount = normalizePaymentAmount(
      biz?.paidAmount ?? biz?.paymentAmount
    );

    const cycle = String(biz?.billingCycle || "monthly").toLowerCase();

    const normalizedCycle = [
      "monthly",
      "quarterly",
      "halfyearly",
      "yearly",
    ].includes(cycle)
      ? cycle
      : "monthly";

    const startDate = normalizeDate(
      biz?.currentPeriodStart || biz?.createdAt
    );

    const endDate = normalizeDate(
      biz?.currentPeriodEnd ||
        addBillingCycle(startDate, normalizedCycle)
    );

    return {
      ...biz,

      category: biz?.category ?? biz?.categoryName ?? null,

      userName: biz?.userName ?? null,
      userEmail: biz?.userEmail ?? null,
      userRole: biz?.userRole ?? null,

      billingCycle: normalizedCycle,

      currentPeriodStart: startDate,

      currentPeriodEnd: endDate,

      subscriptionStatus:
        String(
          biz?.subscriptionStatus ??
            (biz?.isOnboarded ? "active" : "inactive")
        ).toLowerCase() === "active"
          ? "active"
          : "inactive",

      paymentStatus:
        String(biz?.paymentStatus || "pending").toLowerCase() ===
        "paid"
          ? "success"
          : String(biz?.paymentStatus || "pending").toLowerCase(),

      paymentGateway: normalizeGateway(biz?.paymentGateway),

      paidAmount: paymentAmount,
    };
  }

  const openCashActivation = (biz) => {
  setCashBusiness(biz);

  setCashForm({
    planName: "smart",
    billingCycle:
      String(
        biz?.billingCycle || "halfyearly"
      ).toLowerCase(),
    amount: "",
    startDate:
      normalizeDate(
        new Date()
      ),
    note: "",
  });
};

const handleCashActivation = async () => {
  if (!cashBusiness?.id) {
    return;
  }

  const amount = Number(
    cashForm.amount
  );

  if (
    !Number.isFinite(amount) ||
    amount <= 0
  ) {
    toast.error(
      "Enter a valid cash amount."
    );
    return;
  }

  if (!cashForm.startDate) {
    toast.error(
      "Select the subscription start date."
    );
    return;
  }

  setCashLoading(true);

  const toastId = toast.loading(
    "Activating business with cash..."
  );

  try {
    const response = await fetch(
      "/api/payment/create-cash",
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify({
          businessId:
            cashBusiness.id,

          planName: "smart",

          billingCycle:
            cashForm.billingCycle,

          amount,

          startDate:
            cashForm.startDate,

          note:
            cashForm.note?.trim() ||
            null,
        }),
      }
    );

    const data =
      await response.json();

    if (!response.ok) {
      throw new Error(
        data?.error ||
          "Failed to activate business."
      );
    }

    toast.success(
      "Cash payment recorded. Business activated.",
      {
        id: toastId,
      }
    );

    setCashBusiness(null);

    await fetchBusinesses();
  } catch (error) {
    console.error(
      "Cash activation error:",
      error
    );

    toast.error(
      error?.message ||
        "Unable to activate business.",
      {
        id: toastId,
      }
    );
  } finally {
    setCashLoading(false);
  }
};

  const displayValue = (value) => {
    if (
      value === null ||
      value === undefined ||
      value === ""
    ) {
      return "Not provided";
    }

    return String(value);
  };

  const setField = (field, value) => {
    setEditFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const openDetails = (biz) => {
    const normalized = normalizeBusiness(biz);

    setSelectedBusiness(normalized);
    setOriginalBusiness(normalized);
    setEditFormData({ ...normalized });
    setIsEditMode(false);
  };

  const openEdit = (biz) => {
    const normalized = normalizeBusiness(biz);

    setSelectedBusiness(normalized);
    setOriginalBusiness(normalized);
    setEditFormData({ ...normalized });
    setIsEditMode(true);
  };

  const closeDetails = () => {
    setSelectedBusiness(null);
    setOriginalBusiness(null);
    setEditFormData({});
    setIsEditMode(false);
  };

  const hasSensitiveChanges = (original, current) => {
    if (!original || !current) return false;

    return (
      String(original.billingCycle || "monthly") !==
        String(current.billingCycle || "monthly") ||
      normalizeDate(original.currentPeriodStart) !==
        normalizeDate(current.currentPeriodStart) ||
      normalizeDate(original.currentPeriodEnd) !==
        normalizeDate(current.currentPeriodEnd) ||
      String(original.subscriptionStatus || "inactive") !==
        String(current.subscriptionStatus || "inactive") ||
      String(original.paymentStatus || "pending") !==
        String(current.paymentStatus || "pending") ||
      String(normalizeGateway(original.paymentGateway) || "") !==
        String(normalizeGateway(current.paymentGateway) || "") ||
      String(original.paidAmount ?? "") !==
        String(current.paidAmount ?? "")
    );
  };

  const saveBusiness = async (payload, closeAfter = true) => {
    if (!selectedBusiness?.id) {
      return false;
    }

    setActionLoading(true);
    setPasswordError("");

    const toastId = toast.loading(
      "Saving business changes..."
    );

    try {
      const response = await fetch(
        "/api/admin/update-business",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...payload,
            id: selectedBusiness.id,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data?.error ||
            data?.message ||
            "Update failed"
        );
      }

      toast.success(
        "Business updated successfully",
        {
          id: toastId,
        }
      );

      await fetchBusinesses();

      const updated = normalizeBusiness({
        ...selectedBusiness,
        ...payload,
      });

      setSelectedBusiness(updated);
      setOriginalBusiness(updated);
      setEditFormData({ ...updated });

      if (closeAfter) {
        setIsEditMode(false);
      }

      return true;
    } catch (error) {
      console.error(
        "Update business error:",
        error
      );

      setPasswordError(
        error.message ||
          "Unable to update business"
      );

      toast.error(
        error.message ||
          "Unable to update business",
        {
          id: toastId,
        }
      );

      return false;
    } finally {
      setActionLoading(false);
    }
  };

  const handleEditSubmit = async (event) => {
    event?.preventDefault();

    if (!selectedBusiness) return;

    if (
      !String(
        editFormData.businessName || ""
      ).trim()
    ) {
      toast.error(
        "Business name is required"
      );
      return;
    }

    if (
      !String(
        editFormData.businessPhone || ""
      ).trim()
    ) {
      toast.error(
        "Business phone is required"
      );
      return;
    }

    if (
      !String(
        editFormData.shippingAddress || ""
      ).trim()
    ) {
      toast.error(
        "Shipping address is required"
      );
      return;
    }

    const payload = {
      businessName:
        editFormData.businessName?.trim() ||
        null,

      ownerName:
        editFormData.ownerName?.trim() ||
        null,

      categoryId:
        editFormData.categoryId === "" ||
        editFormData.categoryId == null
          ? null
          : Number(editFormData.categoryId),

      businessType:
        editFormData.businessType || null,

      description:
        editFormData.description || null,

      logoUrl:
        editFormData.logoUrl || null,

      businessPhone:
        editFormData.businessPhone?.trim() ||
        null,

      emailAddress:
        editFormData.emailAddress?.trim() ||
        null,

      instagramUrl:
        editFormData.instagramUrl?.trim() ||
        null,

      facebookUrl:
        editFormData.facebookUrl?.trim() ||
        null,

      websiteUrl:
        editFormData.websiteUrl?.trim() ||
        null,

      shippingAddress:
        editFormData.shippingAddress?.trim() ||
        null,

      city:
        editFormData.city?.trim() || null,

      state:
        editFormData.state?.trim() || null,

      shippingPincode:
        editFormData.shippingPincode?.trim() ||
        null,

      googleMapsUrl:
        editFormData.googleMapsUrl?.trim() ||
        null,

      googleReviewUrl:
        editFormData.googleReviewUrl?.trim() ||
        null,

      autoKeywords:
        editFormData.autoKeywords || null,

      aiKeywordSuggestions:
        editFormData.aiKeywordSuggestions ||
        null,

      openTime:
        editFormData.openTime || null,

      closeTime:
        editFormData.closeTime || null,

      shippingStatus:
        editFormData.shippingStatus ||
        "in-production",

      isOnboarded:
        !!editFormData.isOnboarded,

      isVerified:
        !!editFormData.isVerified,

      marketingCode:
        editFormData.marketingCode || null,

      brandColor:
        editFormData.brandColor ||
        "#3182ce",

      paymentStatus:
        editFormData.paymentStatus ||
        "pending",

      billingCycle:
        editFormData.billingCycle ||
        "monthly",

      currentPeriodStart:
        normalizeDate(
          editFormData.currentPeriodStart
        ) || null,

      currentPeriodEnd:
        normalizeDate(
          editFormData.currentPeriodEnd
        ) || null,

      subscriptionStatus:
        editFormData.subscriptionStatus ||
        "inactive",

      paymentGateway:
        normalizeGateway(
          editFormData.paymentGateway
        ),

      paidAmount:
        editFormData.paidAmount === "" ||
        editFormData.paidAmount == null
          ? null
          : Number(
              editFormData.paidAmount
            ),
    };

    const sensitive = hasSensitiveChanges(
      originalBusiness || selectedBusiness,
      {
        ...selectedBusiness,
        ...payload,
      }
    );

    if (sensitive) {
      setConfirmPassword("");
      setPasswordError("");
      setIsPasswordModalOpen(true);
      return;
    }

    await saveBusiness(payload);
  };

  const confirmSensitiveChanges =
    async () => {
      if (!confirmPassword.trim()) {
        setPasswordError(
          "Enter your admin password"
        );
        return;
      }

      setConfirmLoading(true);

      const success = await saveBusiness({
        ...editFormData,

        adminPassword:
          confirmPassword,

        businessName:
          editFormData.businessName?.trim() ||
          null,

        ownerName:
          editFormData.ownerName?.trim() ||
          null,

        businessPhone:
          editFormData.businessPhone?.trim() ||
          null,

        emailAddress:
          editFormData.emailAddress?.trim() ||
          null,

        shippingAddress:
          editFormData.shippingAddress?.trim() ||
          null,

        categoryId:
          editFormData.categoryId === "" ||
          editFormData.categoryId == null
            ? null
            : Number(
                editFormData.categoryId
              ),

        paymentGateway:
          normalizeGateway(
            editFormData.paymentGateway
          ),

        paidAmount:
          editFormData.paidAmount === "" ||
          editFormData.paidAmount == null
            ? null
            : Number(
                editFormData.paidAmount
              ),

        currentPeriodStart:
          normalizeDate(
            editFormData.currentPeriodStart
          ) || null,

        currentPeriodEnd:
          normalizeDate(
            editFormData.currentPeriodEnd
          ) || null,
      });

      setConfirmLoading(false);

      if (success) {
        setIsPasswordModalOpen(false);
        setConfirmPassword("");
        setPasswordError("");
      }
    };

  const handleDeactivate = async () => {
    if (!deactivatingBusiness?.id) {
      return;
    }

    setDeactivateLoading(true);

    const toastId = toast.loading(
      "Deactivating business..."
    );

    try {
      const response = await fetch(
        `/api/admin/business/${deactivatingBusiness.id}/deactivate`,
        {
          method: "PATCH",
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data?.message ||
            "Failed to deactivate business"
        );
      }

      setBusinesses((prev) =>
        prev.map((item) =>
          item.id ===
          deactivatingBusiness.id
            ? {
                ...item,
                isOnboarded: false,
                subscriptionStatus:
                  "inactive",
              }
            : item
        )
      );

      if (
        selectedBusiness?.id ===
        deactivatingBusiness.id
      ) {
        setSelectedBusiness((prev) =>
          prev
            ? {
                ...prev,
                isOnboarded: false,
                subscriptionStatus:
                  "inactive",
              }
            : prev
        );
      }

      setDeactivatingBusiness(null);

      toast.success(
        "Business deactivated successfully",
        {
          id: toastId,
        }
      );
    } catch (error) {
      console.error(
        "Deactivate error:",
        error
      );

      toast.error(
        error.message ||
          "Unable to deactivate business",
        {
          id: toastId,
        }
      );
    } finally {
      setDeactivateLoading(false);
    }
  };

  const handlePermanentDelete =
    async () => {
      if (!deletingBusiness?.id) {
        return;
      }

      if (!adminPassword.trim()) {
        toast.error(
          "Enter your admin password"
        );
        return;
      }

      setDeleteLoading(true);

      const toastId = toast.loading(
        "Permanently deleting business..."
      );

      try {
        const response = await fetch(
          `/api/admin/business/${deletingBusiness.id}/delete`,
          {
            method: "DELETE",
            headers: {
              "Content-Type":
                "application/json",
            },
            body: JSON.stringify({
              password: adminPassword,
            }),
          }
        );

        const data =
          await response.json();

        if (!response.ok) {
          throw new Error(
            data?.message ||
              "Failed to permanently delete business"
          );
        }

        setBusinesses((prev) =>
          prev.filter(
            (item) =>
              item.id !==
              deletingBusiness.id
          )
        );

        if (
          selectedBusiness?.id ===
          deletingBusiness.id
        ) {
          closeDetails();
        }

        setDeletingBusiness(null);
        setAdminPassword("");

        toast.success(
          "Business permanently deleted",
          {
            id: toastId,
          }
        );
      } catch (error) {
        console.error(
          "Delete error:",
          error
        );

        toast.error(
          error.message ||
            "Unable to delete business",
          {
            id: toastId,
          }
        );
      } finally {
        setDeleteLoading(false);
      }
    };

  const getPlanInfo = (biz) => {
    const cycle = String(
      biz?.billingCycle || "monthly"
    ).toLowerCase();

    const startDate = normalizeDate(
      biz?.currentPeriodStart ||
        biz?.createdAt
    );

    const endDate = normalizeDate(
      biz?.currentPeriodEnd ||
        addBillingCycle(
          startDate,
          cycle
        )
    );

    const amount =
      normalizePaymentAmount(
        biz?.paidAmount
      );

    let planName =
      biz?.planType ||
      biz?.planName ||
      "SMART PLAN";

    planName = String(
      planName
    ).toUpperCase();

    const expired = endDate
      ? new Date(
          `${endDate}T23:59:59`
        ) < new Date()
      : false;

    return {
      planName,
      cycle,
      startDate,
      endDate,
      amount,
      expired,
    };
  };

  
  const handlePreviewInvoice = async (biz) => {
  if (!biz) return;

  try {
    const plan = getPlanInfo(biz);
    const total = Number(plan?.amount || 0);

    const doc = new jsPDF({
      orientation: "landscape",
      unit: "mm",
      format: "a4",
      compress: true,
    });

    const W = 297;
    const H = 210;
    const M = 14;
    const R = W - M;

    const primary = [30, 64, 175];
    const dark = [15, 23, 42];
    const muted = [100, 116, 139];
    const border = [226, 232, 240];
    const lightBg = [248, 250, 252];
    const green = [22, 163, 74];

    doc.setFont("helvetica", "normal");

    const gateway = normalizeGateway(biz.paymentGateway);

    const paymentMode =
      gateway === "CASH_MODE"
        ? "Cash"
        : gateway === "RAZORPAY"
          ? "Razorpay / Online"
          : gateway === "TEST_MODE"
            ? "Test Mode"
            : "Online";

    const paymentStatus = String(
      biz.paymentStatus || "PAID"
    )
      .trim()
      .toUpperCase();

    const invoiceNumber = `INV-BS-${String(
      biz.id || 0
    ).padStart(5, "0")}`;

    const businessName = String(
      biz.businessName || "Business"
    );

    const ownerName = String(
      biz.ownerName ||
        biz.userName ||
        "Not provided"
    );

    const phone = String(
      biz.businessPhone || "Not provided"
    );

    const email = String(
      biz.emailAddress ||
        biz.userEmail ||
        "Not provided"
    );

    const planName = String(
      plan?.planName ||
        "BrandSync Subscription"
    );

    const cycle = humanCycle(plan?.cycle);

    const formattedTotal = total.toLocaleString(
      "en-IN",
      {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
      }
    );

    // -----------------------------------------
    // LOGO
    // -----------------------------------------
    const loadImage = async (src) => {
      const response = await fetch(src, {
        cache: "no-store",
      });

      if (!response.ok) {
        throw new Error(
          `Logo loading failed: ${response.status}`
        );
      }

      const blob = await response.blob();

      return await new Promise((resolve, reject) => {
        const reader = new FileReader();

        reader.onloadend = () => {
          resolve(reader.result);
        };

        reader.onerror = reject;
        reader.readAsDataURL(blob);
      });
    };

    let logo = null;

    try {
      logo = await loadImage("/whitebglogo.png");
    } catch (error) {
      console.warn(
        "BrandSync logo unavailable:",
        error
      );
    }

    // -----------------------------------------
    // RUPEE ICON
    // -----------------------------------------
    const createRupeeIcon = (
      size = 96,
      color = "#0F172A"
    ) => {
      const canvas =
        document.createElement("canvas");

      canvas.width = size;
      canvas.height = size;

      const ctx = canvas.getContext("2d");

      if (!ctx) {
        throw new Error(
          "Canvas is not supported"
        );
      }

      ctx.clearRect(
        0,
        0,
        size,
        size
      );

      ctx.fillStyle = color;

      ctx.font = `bold ${Math.round(
        size * 0.76
      )}px Arial, sans-serif`;

      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      ctx.fillText(
        "₹",
        size / 2,
        size / 2
      );

      return canvas.toDataURL("image/png");
    };

    const rupeeDark = createRupeeIcon(
      96,
      "#0F172A"
    );

    const rupeePrimary = createRupeeIcon(
      96,
      "#1E40AF"
    );

    // -----------------------------------------
    // MONEY FUNCTION
    // -----------------------------------------
    const drawMoney = (
      amountText,
      x,
      y,
      {
        fontSize = 10,
        iconSize = 4,
        color = dark,
        bold = true,
      } = {}
    ) => {
      doc.setFont(
        "helvetica",
        bold ? "bold" : "normal"
      );

      doc.setFontSize(fontSize);
      doc.setTextColor(...color);

      const textWidth =
        doc.getTextWidth(amountText);

      doc.text(
        amountText,
        x,
        y,
        {
          align: "right",
        }
      );

      doc.addImage(
        color === primary
          ? rupeePrimary
          : rupeeDark,
        "PNG",
        x -
          textWidth -
          iconSize -
          1.5,
        y -
          iconSize +
          0.8,
        iconSize,
        iconSize,
        undefined,
        "FAST"
      );
    };

    // -----------------------------------------
    // WHITE BACKGROUND
    // -----------------------------------------
    doc.setFillColor(255, 255, 255);

    doc.rect(
      0,
      0,
      W,
      H,
      "F"
    );

    // -----------------------------------------
    // TOP BLUE LINE
    // -----------------------------------------
    doc.setFillColor(...primary);

    doc.rect(
      0,
      0,
      W,
      3,
      "F"
    );

    // -----------------------------------------
    // HEADER
    // -----------------------------------------
    if (logo) {
      doc.addImage(
        logo,
        "PNG",
        M,
        9,
        45,
        12,
        undefined,
        "FAST"
      );
    } else {
      doc.setFont(
        "helvetica",
        "bold"
      );

      doc.setFontSize(20);
      doc.setTextColor(...dark);

      doc.text(
        "BrandSync",
        M,
        19
      );
    }

    doc.setFont(
      "helvetica",
      "normal"
    );

    doc.setFontSize(7);
    doc.setTextColor(...muted);

    doc.text(
      "AI-powered business growth platform",
      M,
      25
    );

    // -----------------------------------------
    // INVOICE TITLE
    // -----------------------------------------
    doc.setFont(
      "helvetica",
      "bold"
    );

    doc.setFontSize(21);
    doc.setTextColor(...dark);

    doc.text(
      "INVOICE",
      R,
      17,
      {
        align: "right",
      }
    );

    doc.setFont(
      "helvetica",
      "normal"
    );

    doc.setFontSize(7.5);
    doc.setTextColor(...muted);

    doc.text(
      invoiceNumber,
      R,
      24,
      {
        align: "right",
      }
    );

    doc.text(
      `Date: ${formatDate(
        biz.createdAt
      )}`,
      R,
      29,
      {
        align: "right",
      }
    );

    // -----------------------------------------
    // DIVIDER
    // -----------------------------------------
    doc.setDrawColor(...border);
    doc.setLineWidth(0.35);

    doc.line(
      M,
      34,
      R,
      34
    );

    // -----------------------------------------
    // BILL TO
    // -----------------------------------------
    doc.setFont(
      "helvetica",
      "bold"
    );

    doc.setFontSize(7);
    doc.setTextColor(...primary);

    doc.text(
      "BILL TO",
      M,
      43
    );

    doc.setFontSize(10.5);
    doc.setTextColor(...dark);

    doc.text(
      businessName,
      M,
      50
    );

    doc.setFont(
      "helvetica",
      "normal"
    );

    doc.setFontSize(7.2);
    doc.setTextColor(...muted);

    doc.text(
      `Owner: ${ownerName}`,
      M,
      56
    );

    doc.text(
      `Phone: ${phone}`,
      74,
      56
    );

    doc.text(
      `Email: ${email}`,
      135,
      56
    );

    // -----------------------------------------
    // PAYMENT STATUS
    // -----------------------------------------
    const badgeX = R - 48;
    const badgeY = 40;
    const badgeW = 48;
    const badgeH = 16;

    if (paymentStatus === "PAID") {
      doc.setFillColor(
        240,
        253,
        244
      );
    } else {
      doc.setFillColor(
        ...lightBg
      );
    }

    doc.roundedRect(
      badgeX,
      badgeY,
      badgeW,
      badgeH,
      2,
      2,
      "F"
    );

    doc.setFont(
      "helvetica",
      "bold"
    );

    doc.setFontSize(6.2);

    doc.setTextColor(
      ...(paymentStatus === "PAID"
        ? green
        : muted)
    );

    doc.text(
      "PAYMENT STATUS",
      badgeX + 4,
      badgeY + 6
    );

    doc.setFontSize(8);

    doc.text(
      paymentStatus,
      badgeX + 4,
      badgeY + 12.5
    );

    // -----------------------------------------
    // TABLE
    // -----------------------------------------
    const tableY = 65;
    const tableW = R - M;

    doc.setFillColor(...primary);

    doc.roundedRect(
      M,
      tableY,
      tableW,
      10,
      1.5,
      1.5,
      "F"
    );

    doc.setFont(
      "helvetica",
      "bold"
    );

    doc.setFontSize(7);
    doc.setTextColor(
      255,
      255,
      255
    );

    doc.text(
      "DESCRIPTION",
      M + 5,
      tableY + 6.5
    );

    doc.text(
      "BILLING PERIOD",
      184,
      tableY + 6.5
    );

    doc.text(
      "AMOUNT",
      R - 5,
      tableY + 6.5,
      {
        align: "right",
      }
    );

    // -----------------------------------------
    // TABLE ROW
    // -----------------------------------------
    const rowY = tableY + 10;

    doc.setFillColor(
      ...lightBg
    );

    doc.rect(
      M,
      rowY,
      tableW,
      22,
      "F"
    );

    doc.setFont(
      "helvetica",
      "bold"
    );

    doc.setFontSize(9);
    doc.setTextColor(...dark);

    doc.text(
      planName,
      M + 5,
      rowY + 8
    );

    doc.setFont(
      "helvetica",
      "normal"
    );

    doc.setFontSize(7.2);
    doc.setTextColor(...muted);

    doc.text(
      `Subscription: ${cycle}`,
      M + 5,
      rowY + 15
    );

    doc.text(
      `${formatDate(
        plan?.startDate
      )} - ${formatDate(
        plan?.endDate
      )}`,
      184,
      rowY + 10
    );

    // -----------------------------------------
    // AMOUNT
    // -----------------------------------------
    drawMoney(
      formattedTotal,
      R - 5,
      rowY + 10,
      {
        fontSize: 10,
        iconSize: 5,
        color: dark,
        bold: true,
      }
    );

    // -----------------------------------------
    // SUMMARY
    // -----------------------------------------
    const summaryY =
      rowY + 30;

    // -----------------------------------------
    // PAYMENT INFO
    // -----------------------------------------
    doc.setFillColor(
      252,
      253,
      255
    );

    doc.setDrawColor(...border);

    doc.roundedRect(
      M,
      summaryY,
      165,
      31,
      2,
      2,
      "FD"
    );

    doc.setFont(
      "helvetica",
      "bold"
    );

    doc.setFontSize(7);
    doc.setTextColor(...primary);

    doc.text(
      "PAYMENT INFORMATION",
      M + 6,
      summaryY + 7
    );

    doc.setFont(
      "helvetica",
      "normal"
    );

    doc.setFontSize(7.2);
    doc.setTextColor(...muted);

    doc.text(
      "Method",
      M + 6,
      summaryY + 16
    );

    doc.setFont(
      "helvetica",
      "bold"
    );

    doc.setTextColor(...dark);

    doc.text(
      paymentMode,
      M + 30,
      summaryY + 16
    );

    doc.setFont(
      "helvetica",
      "normal"
    );

    doc.setTextColor(...muted);

    doc.text(
      "Status",
      M + 90,
      summaryY + 16
    );

    doc.setFont(
      "helvetica",
      "bold"
    );

    doc.setTextColor(
      ...(paymentStatus === "PAID"
        ? green
        : dark)
    );

    doc.text(
      paymentStatus,
      M + 112,
      summaryY + 16
    );

    doc.setFont(
      "helvetica",
      "normal"
    );

    doc.setTextColor(...muted);

    doc.text(
      "Invoice",
      M + 6,
      summaryY + 24
    );

    doc.setFont(
      "helvetica",
      "bold"
    );

    doc.setTextColor(...dark);

    doc.text(
      invoiceNumber,
      M + 30,
      summaryY + 24
    );

    // -----------------------------------------
    // TOTAL BOX
    // -----------------------------------------
    const totalBoxX = M + 172;
    const totalBoxW =
      R - totalBoxX;

    doc.setFillColor(
      248,
      250,
      252
    );

    doc.setDrawColor(...border);

    doc.roundedRect(
      totalBoxX,
      summaryY,
      totalBoxW,
      31,
      2,
      2,
      "FD"
    );

    doc.setFont(
      "helvetica",
      "normal"
    );

    doc.setFontSize(8);
    doc.setTextColor(...muted);

    doc.text(
      "TOTAL",
      totalBoxX + 8,
      summaryY + 9
    );

    drawMoney(
      formattedTotal,
      R - 8,
      summaryY + 19,
      {
        fontSize: 18,
        iconSize: 8,
        color: primary,
        bold: true,
      }
    );

    doc.setFont(
      "helvetica",
      "normal"
    );

    doc.setFontSize(6.7);
    doc.setTextColor(...muted);

    doc.text(
      paymentStatus === "PAID"
        ? "Payment received"
        : "Payment Paid",
      R - 8,
      summaryY + 27,
      {
        align: "right",
      }
    );

    // -----------------------------------------
    // FOOTER
    // -----------------------------------------
    const footerY = 177;

    doc.setDrawColor(...border);

    doc.line(
      M,
      footerY,
      R,
      footerY
    );

    doc.setFont(
      "helvetica",
      "bold"
    );

    doc.setFontSize(7.5);
    doc.setTextColor(...dark);

    doc.text(
      "BrandSync",
      M,
      footerY + 8
    );

    doc.setFont(
      "helvetica",
      "normal"
    );

    doc.setFontSize(6.8);
    doc.setTextColor(...muted);

    doc.text(
      "Thank you for choosing BrandSync.",
      M,
      footerY + 14
    );

    doc.text(
      "Computer-generated invoice",
      R,
      footerY + 8,
      {
        align: "right",
      }
    );

    doc.text(
      `Generated: ${formatDateTime(
        new Date()
      )}`,
      R,
      footerY + 14,
      {
        align: "right",
      }
    );

    // -----------------------------------------
    // BOTTOM LINE
    // -----------------------------------------
    doc.setFillColor(...primary);

    doc.rect(
      0,
      H - 3,
      W,
      3,
      "F"
    );

    // -----------------------------------------
    // OPEN PDF
    // -----------------------------------------
    const blobUrl =
      doc.output("bloburl");

    window.open(
      blobUrl,
      "_blank",
      "noopener,noreferrer"
    );

    toast.success(
      "Invoice preview opened"
    );
  } catch (error) {
    console.error(
      "Invoice generation error:",
      error
    );

    toast.error(
      "Failed to generate invoice"
    );
  }
};

const handleResetOwnerPassword = async () => {
  if (!selectedBusiness?.id) {
    alert("Please select a business.");
    return;
  }

  if (
    typeof newOwnerPassword !== "string" ||
    newOwnerPassword.trim().length < 8
  ) {
    alert("Enter a new password with at least 8 characters.");
    return;
  }

  setResettingOwnerPassword(true);

  try {
    const response = await fetch(
      `/api/admin/business/${selectedBusiness.id}/reset-password`,
      {
        method: "POST",
        credentials: "same-origin",
        headers: {
          "Content-Type": "application/json",
        },
        cache: "no-store",
        body: JSON.stringify({
          newPassword: newOwnerPassword,
        }),
      }
    );

    const result = await response.json().catch(() => ({}));

    if (!response.ok) {
      throw new Error(
        result.error || `Request failed (${response.status}).`
      );
    }

    if (!result.success) {
      throw new Error(
        result.message || "Password reset failed."
      );
    }

    setNewOwnerPassword("");

    alert(
      `Password updated successfully for ${
        result.businessName || "this business"
      }.`
    );
  } catch (error) {
    console.error("Password reset failed:", error);
    alert(error.message || "Failed to reset the password.");
  } finally {
    setResettingOwnerPassword(false);
  }
};

  if (loading) {
    return <LoadingSkeleton />;
  }

  if (!selectedBusiness) {
    return (
      <div className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-3">
          <div>
            <p className="text-[11px] font-bold tracking-[0.18em] uppercase text-blue-600">
              Client Directory
            </p>

            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 mt-1">
              Businesses
            </h2>

            <p className="text-sm text-slate-500 mt-1">
              Showing businesses linked to owner accounts.
            </p>
          </div>

          <div className="px-3 py-2 bg-white border border-slate-200 rounded-xl text-xs font-semibold text-slate-600 shadow-sm">
            {businesses.length}{" "}
            {businesses.length === 1
              ? "Business"
              : "Businesses"}
          </div>
        </div>

        {businesses.length === 0 ? (
          <EmptyState />
        ) : (
          <>
            <div className="hidden md:block bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left">
                  <thead className="bg-slate-50 border-b border-slate-200">
                    <tr>
                      <th className="px-5 py-4 text-[11px] uppercase tracking-wider text-slate-500">
                        Business
                      </th>

                      <th className="px-5 py-4 text-[11px] uppercase tracking-wider text-slate-500">
                        Owner Account
                      </th>

                      <th className="px-5 py-4 text-[11px] uppercase tracking-wider text-slate-500">
                        Contact
                      </th>

                      <th className="px-5 py-4 text-[11px] uppercase tracking-wider text-slate-500">
                        Subscription
                      </th>

                      <th className="px-5 py-4 text-[11px] uppercase tracking-wider text-slate-500">
                        Payment
                      </th>
                      <th className="px-5 py-4 text-[11px] uppercase tracking-wider text-slate-500">
  Marketing
</th>

                      <th className="px-5 py-4 text-[11px] uppercase tracking-wider text-slate-500 text-right">
                        Actions
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {businesses.map((biz) => {
                      const plan =
                        getPlanInfo(biz);

                      const gateway =
                        normalizeGateway(
                          biz.paymentGateway
                        );

                      return (
                        <tr
                          key={biz.id}
                          onClick={() =>
                            openDetails(biz)
                          }
                          className="hover:bg-slate-50/70 cursor-pointer transition-colors"
                        >
                          <td className="px-5 py-4">
                            <div className="flex items-center gap-3 min-w-[240px]">
                              <BusinessLogo
                                src={biz.logoUrl}
                                small
                              />

                              <div className="min-w-0">
                                <p className="font-bold text-sm text-slate-900 truncate">
                                  {displayValue(
                                    biz.businessName
                                  )}
                                </p>

                                <p className="text-xs text-slate-500 mt-0.5 truncate">
                                  {displayValue(
                                    biz.businessType
                                  )}{" "}
                                  ·{" "}
                                  {biz.city ||
                                    "Location not provided"}
                                </p>
                              </div>
                            </div>
                          </td>

                          <td className="px-5 py-4">
                            <p className="text-sm font-semibold text-slate-800">
                              {displayValue(
                                biz.userName ||
                                  biz.ownerName
                              )}
                            </p>

                            <p className="text-xs text-slate-500 mt-0.5">
                              {displayValue(
                                biz.userEmail ||
                                  biz.emailAddress
                              )}
                            </p>
                          </td>

                          <td className="px-5 py-4">
                            <p className="text-sm text-slate-800">
                              {displayValue(
                                biz.businessPhone
                              )}
                            </p>

                            <p className="text-xs text-slate-500 mt-0.5">
                              {displayValue(
                                biz.city
                              )}
                            </p>
                          </td>

                          <td className="px-5 py-4">
                            <p className="text-sm font-semibold text-slate-800">
                              {plan.planName}
                            </p>

                            <p className="text-xs text-slate-500 mt-0.5">
                              {humanCycle(
                                plan.cycle
                              )}{" "}
                              ·{" "}
                              {plan.expired
                                ? "Expired"
                                : "Active"}
                            </p>
                          </td>

                          <td className="px-5 py-4">
                            <div className="flex items-center gap-2">
                              <GatewayBadge
                                gateway={
                                  gateway
                                }
                              />
                            </div>

                            <p className="text-xs text-slate-500 mt-1">
                              {formatMoney(
                                biz.paidAmount
                              )}
                            </p>
                          </td>

                          <td className="px-5 py-4">
  {biz.marketingSource === "Referral" ? (
    <>
      <p className="text-sm font-semibold text-slate-800">
        {biz.referralMarketer?.name || "Marketing"}
      </p>

      <p className="text-xs text-slate-500 mt-0.5">
        Referral
        {biz.referralMarketer?.role
          ? ` · ${biz.referralMarketer.role}`
          : ""}
      </p>
    </>
  ) : biz.marketingSource === "Coupon" ? (
    <>
      <p className="text-sm font-semibold text-slate-800">
        Direct
      </p>

      <p className="text-xs text-slate-500 mt-0.5">
        Coupon: {biz.couponCode}
      </p>

      <p className="text-xs text-slate-500">
        By {biz.couponMarketer || "Marketing"}
      </p>
    </>
  ) : (
    <>
      <p className="text-sm font-semibold text-slate-800">
        Direct
      </p>

      <p className="text-xs text-slate-500 mt-0.5">
        No marketer assigned
      </p>
    </>
  )}
</td>

                          <td className="px-5 py-4">
                            <div
                              className="flex items-center justify-end gap-1"
                              onClick={(e) =>
                                e.stopPropagation()
                              }
                            >
                              <ActionButton
                                title="View"
                                onClick={() =>
                                  openDetails(
                                    biz
                                  )
                                }
                              >
                                <Eye
                                  size={16}
                                />
                              </ActionButton>

                              <ActionButton
                                title="Edit"
                                onClick={() =>
                                  openEdit(
                                    biz
                                  )
                                }
                              >
                                <Pencil
                                  size={16}
                                />
                              </ActionButton>

                              {biz.isOnboarded && (
                                <ActionButton
                                  title="Deactivate"
                                  onClick={() =>
                                    setDeactivatingBusiness(
                                      biz
                                    )
                                  }
                                >
                                  <UserX
                                    size={16}
                                  />
                                </ActionButton>
                              )}

                              <ActionButton
                                danger
                                title="Delete permanently"
                                onClick={() =>
                                  setDeletingBusiness(
                                    biz
                                  )
                                }
                              >
                                <Trash2
                                  size={16}
                                />
                              </ActionButton>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            <div className="md:hidden space-y-3">
              {businesses.map((biz) => {
                const plan =
                  getPlanInfo(biz);

                const gateway =
                  normalizeGateway(
                    biz.paymentGateway
                  );

                return (
                  <div
                    key={biz.id}
                    onClick={() =>
                      openDetails(biz)
                    }
                    className="bg-white border border-slate-200 rounded-2xl p-4 shadow-sm cursor-pointer"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <BusinessLogo
                          src={biz.logoUrl}
                          small
                        />

                        <div className="min-w-0">
                          <p className="font-bold text-sm text-slate-900 truncate">
                            {displayValue(
                              biz.businessName
                            )}
                          </p>

                          <p className="text-xs text-slate-500 truncate">
                            {displayValue(
                              biz.ownerName ||
                                biz.userName
                            )}
                          </p>
                        </div>
                      </div>

                      <GatewayBadge
                        gateway={gateway}
                        compact
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3 mt-4 pt-3 border-t border-slate-100">
                      <MiniInfo
                        label="Phone"
                        value={
                          biz.businessPhone
                        }
                      />

                      <MiniInfo
                        label="Owner Email"
                        value={
                          biz.userEmail ||
                          biz.emailAddress
                        }
                      />

                      <MiniInfo
                        label="Plan"
                        value={`${plan.planName} · ${humanCycle(
                          plan.cycle
                        )}`}
                      />

                      <MiniInfo
                        label="Paid"
                        value={formatMoney(
                          biz.paidAmount
                        )}
                      />
                    </div>

                    <div
                      className="flex items-center justify-end gap-1.5 mt-4 pt-3 border-t border-slate-100"
                      onClick={(e) =>
                        e.stopPropagation()
                      }
                    >
                      <ActionButton
                        title="View"
                        onClick={() =>
                          openDetails(
                            biz
                          )
                        }
                      >
                        <Eye size={16} />
                      </ActionButton>

                      <ActionButton
                        title="Edit"
                        onClick={() =>
                          openEdit(biz)
                        }
                      >
                        <Pencil size={16} />
                      </ActionButton>

                      {biz.isOnboarded && (
                        <ActionButton
                          title="Deactivate"
                          onClick={() =>
                            setDeactivatingBusiness(
                              biz
                            )
                          }
                        >
                          <UserX
                            size={16}
                          />
                        </ActionButton>
                      )}

                      <ActionButton
                        danger
                        title="Delete permanently"
                        onClick={() =>
                          setDeletingBusiness(
                            biz
                          )
                        }
                      >
                        <Trash2
                          size={16}
                        />
                      </ActionButton>
                    </div>
                  </div>
                );
              })}
            </div>
          </>
        )}

        <Modal
          open={!!deactivatingBusiness}
          title="Deactivate Business"
          onClose={() =>
            !deactivateLoading &&
            setDeactivatingBusiness(
              null
            )
          }
        >
          <p className="text-sm text-slate-600 leading-6">
            This will mark{" "}
            <strong>
              {deactivatingBusiness?.businessName ||
                "this business"}
            </strong>{" "}
            as inactive. The business record
            will remain in the database.
          </p>

          <div className="flex justify-end gap-2 mt-6">
            <button
              type="button"
              disabled={
                deactivateLoading
              }
              onClick={() =>
                setDeactivatingBusiness(
                  null
                )
              }
              className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-sm font-semibold"
            >
              Cancel
            </button>

            <button
              type="button"
              disabled={
                deactivateLoading
              }
              onClick={
                handleDeactivate
              }
              className="px-4 py-2 rounded-xl bg-amber-600 text-white text-sm font-semibold flex items-center gap-2"
            >
              {deactivateLoading && (
                <Loader2
                  size={15}
                  className="animate-spin"
                />
              )}
              Deactivate
            </button>
          </div>
        </Modal>

        <Modal
          open={!!deletingBusiness}
          title="Permanently Delete Business"
          onClose={() =>
            !deleteLoading &&
            setDeletingBusiness(
              null
            )
          }
        >
          <div className="p-3 bg-red-50 border border-red-100 rounded-xl text-sm text-red-700 leading-6">
            This action is permanent.
            Your delete API must delete the
            business and its related records
            according to your database rules.
          </div>

          <div className="mt-4">
            <label className="block text-xs font-semibold text-slate-500 mb-1.5">
              Admin Password
            </label>

            <input
              type="password"
              autoComplete="current-password"
              value={adminPassword}
              onChange={(e) =>
                setAdminPassword(
                  e.target.value
                )
              }
              placeholder="Enter admin password"
              className={INPUT_CLASS}
            />
          </div>

          <div className="flex justify-end gap-2 mt-6">
            <button
              type="button"
              disabled={deleteLoading}
              onClick={() =>
                setDeletingBusiness(
                  null
                )
              }
              className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-sm font-semibold"
            >
              Cancel
            </button>

            <button
              type="button"
              disabled={deleteLoading}
              onClick={
                handlePermanentDelete
              }
              className="px-4 py-2 rounded-xl bg-red-600 text-white text-sm font-semibold flex items-center gap-2"
            >
              {deleteLoading && (
                <Loader2
                  size={15}
                  className="animate-spin"
                />
              )}
              Delete Permanently
            </button>
          </div>
        </Modal>

        <Modal
  open={!!cashBusiness}
  title="Activate Business with Cash"
  onClose={() =>
    !cashLoading &&
    setCashBusiness(null)
  }
>
  <div className="space-y-5">

    <div className="p-4 rounded-xl bg-emerald-50 border border-emerald-100">
      <p className="text-xs font-semibold text-emerald-700 uppercase tracking-wide">
        Cash Payment
      </p>

      <p className="text-lg font-bold text-slate-900 mt-1">
        {cashBusiness?.businessName ||
          "Business"}
      </p>

      <p className="text-sm text-slate-500 mt-1">
        The subscription will be activated
        immediately.
      </p>
    </div>

    <div>
      <label className="block text-xs font-semibold text-slate-600 mb-1.5">
        Plan Name
      </label>

      <input
        value="Smart"
        readOnly
        className={`${INPUT_CLASS} bg-slate-100`}
      />
    </div>

    <div>
      <label className="block text-xs font-semibold text-slate-600 mb-1.5">
        Billing Cycle
      </label>

      <select
        value={
          cashForm.billingCycle
        }
        onChange={(e) =>
          setCashForm((prev) => ({
            ...prev,
            billingCycle:
              e.target.value,
          }))
        }
        className={INPUT_CLASS}
      >
        <option value="monthly">
          Monthly
        </option>

        <option value="quarterly">
          Quarterly
        </option>

        <option value="halfyearly">
          Half-Yearly
        </option>

        <option value="yearly">
          Yearly
        </option>
      </select>
    </div>

    <div>
      <label className="block text-xs font-semibold text-slate-600 mb-1.5">
        Custom Cash Amount (₹)
      </label>

      <input
        type="number"
        min="1"
        step="0.01"
        value={cashForm.amount}
        onChange={(e) =>
          setCashForm((prev) => ({
            ...prev,
            amount: e.target.value,
          }))
        }
        className={INPUT_CLASS}
        placeholder="Enter actual amount received"
      />

      <p className="text-[11px] text-slate-500 mt-1.5">
        This is the actual amount received
        from the business owner.
      </p>
    </div>

    <div>
      <label className="block text-xs font-semibold text-slate-600 mb-1.5">
        Start Date
      </label>

      <input
        type="date"
        value={
          cashForm.startDate
        }
        onChange={(e) =>
          setCashForm((prev) => ({
            ...prev,
            startDate:
              e.target.value,
          }))
        }
        className={INPUT_CLASS}
      />
    </div>

    <div>
      <label className="block text-xs font-semibold text-slate-600 mb-1.5">
        Payment Note
      </label>

      <textarea
        rows={3}
        value={cashForm.note}
        onChange={(e) =>
          setCashForm((prev) => ({
            ...prev,
            note: e.target.value,
          }))
        }
        className={INPUT_CLASS}
        placeholder="Optional note..."
      />
    </div>

    <div className="flex justify-end gap-2 pt-2">

      <button
        type="button"
        disabled={cashLoading}
        onClick={() =>
          setCashBusiness(null)
        }
        className="px-4 py-2.5 rounded-xl bg-slate-100 text-slate-700 text-sm font-semibold"
      >
        Cancel
      </button>

      <button
        type="button"
        disabled={cashLoading}
        onClick={
          handleCashActivation
        }
        className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold disabled:opacity-60"
      >
        {cashLoading && (
          <Loader2
            size={15}
            className="animate-spin"
          />
        )}

        <Banknote size={15} />

        Confirm Cash & Activate
      </button>

    </div>
  </div>
</Modal>
      </div>
    );
  }

  const details =
    getPlanInfo(selectedBusiness);

  const gateway = normalizeGateway(
    selectedBusiness.paymentGateway
  );

  return (
    <div className="space-y-5">
      <div className="bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden">
        <div className="p-4 sm:p-6 border-b border-slate-100">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <button
              type="button"
              onClick={closeDetails}
              className="flex items-center gap-2 text-sm font-semibold text-slate-500 hover:text-slate-900 w-fit"
            >
              <ArrowLeft size={16} />
              Back to Businesses
            </button>
            {/* QR Download Button by Aditya Salokhe */}
            <div className="flex items-center gap-2 self-start sm:self-auto">
              {!isEditMode ? (
                <>
                  <button
                    type="button"
                    disabled={qrDownloading}
                    onClick={() => handleDownloadBusinessQr(selectedBusiness)}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 text-sm font-semibold hover:bg-emerald-100 disabled:opacity-60"
                  >
                    {qrDownloading ? (
                      <Loader2 size={15} className="animate-spin" />
                    ) : (
                      <Download size={15} />
                    )}
                    {qrDownloading ? "Preparing..." : "Download QR"}
                  </button>

                  <button
                    type="button"
                    onClick={() => openEdit(selectedBusiness)}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-blue-50 text-blue-700 border border-blue-100 text-sm font-semibold"
                  >
                    <Pencil size={15} />
                    Edit Business
                  </button>
                  {/* QR Download Button by Aditya Salokhe */}
                </>
                
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      setEditFormData({
                        ...selectedBusiness,
                      });

                      setIsEditMode(false);

                      setPasswordError("");
                    }}
                    className="px-3.5 py-2 rounded-xl bg-slate-100 text-slate-700 text-sm font-semibold"
                  >
                    Cancel
                  </button>

                  <button
                    type="button"
                    disabled={actionLoading}
                    onClick={handleEditSubmit}
                    className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold disabled:opacity-60"
                  >
                    {actionLoading && (
                      <Loader2 size={15} className="animate-spin" />
                    )}
                    Save Changes
                  </button>
                </>
              )}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center gap-4 mt-6">
            <BusinessLogo
              src={isEditMode ? editFormData.logoUrl : selectedBusiness.logoUrl}
              error={isEditMode ? editLogoError : logoError}
              onError={() =>
                isEditMode ? setEditLogoError(true) : setLogoError(true)
              }
            />

            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-bold text-slate-900 break-words">
                  {displayValue(
                    isEditMode
                      ? editFormData.businessName
                      : selectedBusiness.businessName,
                  )}
                </h1>

                <StatusBadge active={!!selectedBusiness.isOnboarded} />
              </div>

              <p className="text-sm text-slate-500 mt-1">
                {displayValue(selectedBusiness.businessType)} ·{" "}
                {selectedBusiness.city || "Location not provided"}
              </p>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-2 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1.5">
                  <Mail size={12} />
                  {displayValue(
                    selectedBusiness.userEmail || selectedBusiness.emailAddress,
                  )}
                </span>

                <span className="inline-flex items-center gap-1.5">
                  <Phone size={12} />
                  {displayValue(selectedBusiness.businessPhone)}
                </span>
              </div>
            </div>
          </div>
        </div>

        {isEditMode ? (
          <EditForm
            data={editFormData}
            setField={setField}
            setData={setEditFormData}
            actionLoading={actionLoading}
            onSubmit={handleEditSubmit}
            newOwnerPassword={newOwnerPassword}
            setNewOwnerPassword={setNewOwnerPassword}
            resettingOwnerPassword={resettingOwnerPassword}
            onResetPassword={handleResetOwnerPassword}
          />
        ) : (
          <DetailsView
            biz={selectedBusiness}
            plan={details}
            gateway={gateway}
            onInvoice={() => handlePreviewInvoice(selectedBusiness)}
          />
        )}
      </div>

      <Modal
        open={isPasswordModalOpen}
        title="Confirm Sensitive Changes"
        onClose={() => !confirmLoading && setIsPasswordModalOpen(false)}
      >
        <p className="text-sm text-slate-600 leading-6">
          You are changing payment or subscription information. Enter the admin
          password to continue.
        </p>

        {passwordError && (
          <div className="mt-4 p-3 rounded-xl bg-red-50 border border-red-100 text-sm text-red-700">
            {passwordError}
          </div>
        )}

        <div className="mt-4">
          <label className="block text-xs font-semibold text-slate-500 mb-1.5">
            Admin Password
          </label>

          <input
            type="password"
            autoFocus
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && confirmSensitiveChanges()}
            placeholder="Enter admin password"
            className={INPUT_CLASS}
          />
        </div>

        <div className="flex justify-end gap-2 mt-6">
          <button
            type="button"
            disabled={confirmLoading}
            onClick={() => setIsPasswordModalOpen(false)}
            className="px-4 py-2 rounded-xl bg-slate-100 text-slate-700 text-sm font-semibold"
          >
            Cancel
          </button>

          <button
            type="button"
            disabled={confirmLoading}
            onClick={confirmSensitiveChanges}
            className="px-4 py-2 rounded-xl bg-blue-600 text-white text-sm font-semibold flex items-center gap-2"
          >
            {confirmLoading && <Loader2 size={15} className="animate-spin" />}
            Confirm & Save
          </button>
        </div>
      </Modal>

      {/* QR Download Button by Aditya Salokhe */}
      <div
        aria-hidden="true"
        style={{
          position: "fixed",
          left: "-12000px",
          top: "0",
          width: `${STANDEE.width}px`,
          height: `${STANDEE.height}px`,
          overflow: "hidden",
          pointerEvents: "none",
          opacity: 1,
          zIndex: 9999,
          background: "#FFFFFF",
        }}
      >
        <StandeeCanvas
          innerRef={standeeExportRef}
          businessName={selectedBusiness?.businessName}
          gatewayUrl={selectedGatewayUrl}
          exportQrDataUrl={exportQrDataUrl}
        />
      </div>
      {/* QR Download Button by Aditya Salokhe */}
    </div>
  );
}

function EditForm({
  data,
  setField,
  setData,
  actionLoading,
  onSubmit,
 newOwnerPassword,
  setNewOwnerPassword,
  resettingOwnerPassword,
  onResetPassword,
})  {
  const updateCycle = (cycle) => {
    const start = normalizeDate(
      data.currentPeriodStart
    );

    setData((prev) => ({
      ...prev,
      billingCycle: cycle,
      currentPeriodEnd:
        addBillingCycle(
          start,
          cycle
        ),
    }));
  };

  const updateStart = (start) => {
    setData((prev) => ({
      ...prev,
      currentPeriodStart: start,
      currentPeriodEnd:
        addBillingCycle(
          start,
          prev.billingCycle
        ),
    }));
  };

  return (
    <form
      onSubmit={onSubmit}
      className="p-4 sm:p-6 space-y-6"
    >
      <FormSection title="Business Information">
        <Field
          label="Business Name"
          required
        >
          <input
            value={
              data.businessName || ""
            }
            onChange={(e) =>
              setField(
                "businessName",
                e.target.value
              )
            }
            className={INPUT_CLASS}
          />
        </Field>

        <Field label="Owner Name">
          <input
            value={
              data.ownerName || ""
            }
            onChange={(e) =>
              setField(
                "ownerName",
                e.target.value
              )
            }
            className={INPUT_CLASS}
          />
        </Field>

        <Field label="Category ID">
          <input
            type="number"
            value={
              data.categoryId ?? ""
            }
            onChange={(e) =>
              setField(
                "categoryId",
                e.target.value
              )
            }
            className={INPUT_CLASS}
          />
        </Field>

        <Field label="Business Type">
          <input
            value={
              data.businessType || ""
            }
            onChange={(e) =>
              setField(
                "businessType",
                e.target.value
              )
            }
            className={INPUT_CLASS}
          />
        </Field>

        <Field label="Brand Color">
          <div className="flex gap-2">
            <input
              type="color"
              value={
                data.brandColor ||
                "#3182ce"
              }
              onChange={(e) =>
                setField(
                  "brandColor",
                  e.target.value
                )
              }
              className="h-10 w-12 rounded-lg border border-slate-200 bg-white"
            />

            <input
              value={
                data.brandColor ||
                "#3182ce"
              }
              onChange={(e) =>
                setField(
                  "brandColor",
                  e.target.value
                )
              }
              className={INPUT_CLASS}
            />
          </div>
        </Field>

        <Field label="Marketing Code">
          <input
            value={
              data.marketingCode || ""
            }
            onChange={(e) =>
              setField(
                "marketingCode",
                e.target.value
              )
            }
            className={INPUT_CLASS}
          />
        </Field>

        <Field
          label="Logo URL"
          full
        >
          <input
            value={
              data.logoUrl || ""
            }
            onChange={(e) =>
              setField(
                "logoUrl",
                e.target.value
              )
            }
            className={INPUT_CLASS}
          />
        </Field>

        <Field
          label="Description"
          full
        >
          <textarea
            rows={3}
            value={
              data.description ||
              ""
            }
            onChange={(e) =>
              setField(
                "description",
                e.target.value
              )
            }
            className={INPUT_CLASS}
          />
        </Field>
      </FormSection>


<FormSection title="Business Login Password">
  <div className="sm:col-span-2 rounded-2xl border border-blue-200 bg-blue-50 p-4 space-y-4">
    <div className="flex items-start gap-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-blue-700 border border-blue-200">
        <KeyRound size={19} />
      </div>

      <div className="min-w-0">
        <h3 className="text-sm font-bold text-slate-900">
          Change Business Owner Password
        </h3>

        <p className="mt-1 text-xs leading-5 text-slate-600">
          Set a new password for this business owner.
          The existing password will stop working after
          the change. The new password will be securely
          hashed before it is saved.
        </p>
      </div>
    </div>

    <Field label="New Owner Password" full>
      <input
        type="password"
        autoComplete="new-password"
        value={newOwnerPassword}
        onChange={(event) =>
          setNewOwnerPassword(event.target.value)
        }
        placeholder="Enter a new password (minimum 8 characters)"
        minLength={8}
        maxLength={128}
        className={INPUT_CLASS}
        disabled={resettingOwnerPassword}
      />
    </Field>

    <button
      type="button"
      onClick={onResetPassword}
      disabled={
        resettingOwnerPassword ||
        newOwnerPassword.trim().length < 8 ||
        newOwnerPassword.length > 128
      }
      className="inline-flex min-h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-blue-700 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-800 disabled:cursor-not-allowed disabled:opacity-50"
    >
      {resettingOwnerPassword ? (
        <Loader2
          size={16}
          className="animate-spin"
        />
      ) : (
        <KeyRound size={16} />
      )}

      {resettingOwnerPassword
        ? "Updating Password..."
        : "Update Owner Password"}
    </button>

    <p className="text-[11px] leading-5 text-slate-500">
      Only an authorized administrator can perform this action.
      The owner must use the new password for subsequent
      email/password logins.
    </p>
  </div>
</FormSection>



      <FormSection title="Contact & Social">
        <Field
          label="Business Phone"
          required
        >
          <input
            value={
              data.businessPhone || ""
            }
            onChange={(e) =>
              setField(
                "businessPhone",
                e.target.value
              )
            }
            className={INPUT_CLASS}
          />
        </Field>

        <Field label="Email Address">
          <input
            type="email"
            value={
              data.emailAddress || ""
            }
            onChange={(e) =>
              setField(
                "emailAddress",
                e.target.value
              )
            }
            className={INPUT_CLASS}
          />
        </Field>

        <Field label="Instagram URL">
          <input
            value={
              data.instagramUrl || ""
            }
            onChange={(e) =>
              setField(
                "instagramUrl",
                e.target.value
              )
            }
            className={INPUT_CLASS}
          />
        </Field>

        <Field label="Facebook URL">
          <input
            value={
              data.facebookUrl || ""
            }
            onChange={(e) =>
              setField(
                "facebookUrl",
                e.target.value
              )
            }
            className={INPUT_CLASS}
          />
        </Field>

        <Field
          label="Website URL"
          full
        >
          <input
            value={
              data.websiteUrl || ""
            }
            onChange={(e) =>
              setField(
                "websiteUrl",
                e.target.value
              )
            }
            className={INPUT_CLASS}
          />
        </Field>
      </FormSection>

      <FormSection title="Location">
        <Field
          label="Shipping Address"
          full
          required
        >
          <textarea
            rows={3}
            value={
              data.shippingAddress ||
              ""
            }
            onChange={(e) =>
              setField(
                "shippingAddress",
                e.target.value
              )
            }
            className={INPUT_CLASS}
          />
        </Field>

        <Field label="City">
          <input
            value={
              data.city || ""
            }
            onChange={(e) =>
              setField(
                "city",
                e.target.value
              )
            }
            className={INPUT_CLASS}
          />
        </Field>

        <Field label="State">
          <input
            value={
              data.state || ""
            }
            onChange={(e) =>
              setField(
                "state",
                e.target.value
              )
            }
            className={INPUT_CLASS}
          />
        </Field>

        <Field label="Pincode">
          <input
            value={
              data.shippingPincode ||
              ""
            }
            onChange={(e) =>
              setField(
                "shippingPincode",
                e.target.value
              )
            }
            className={INPUT_CLASS}
          />
        </Field>

        <Field
          label="Google Maps URL"
          full
        >
          <input
            value={
              data.googleMapsUrl ||
              ""
            }
            onChange={(e) =>
              setField(
                "googleMapsUrl",
                e.target.value
              )
            }
            className={INPUT_CLASS}
          />
        </Field>

        <Field
          label="Google Review URL"
          full
        >
          <input
            value={
              data.googleReviewUrl ||
              ""
            }
            onChange={(e) =>
              setField(
                "googleReviewUrl",
                e.target.value
              )
            }
            className={INPUT_CLASS}
          />
        </Field>
      </FormSection>

      <FormSection title="Business Status">
        <Field label="Onboarded Status">
          <select
            value={
              data.isOnboarded
                ? "active"
                : "inactive"
            }
            onChange={(e) =>
              setField(
                "isOnboarded",
                e.target.value ===
                  "active"
              )
            }
            className={INPUT_CLASS}
          >
            <option value="active">
              Active / Onboarded
            </option>

            <option value="inactive">
              Inactive
            </option>
          </select>
        </Field>

        <Field label="Verified">
          <select
            value={
              data.isVerified
                ? "yes"
                : "no"
            }
            onChange={(e) =>
              setField(
                "isVerified",
                e.target.value ===
                  "yes"
              )
            }
            className={INPUT_CLASS}
          >
            <option value="yes">
              Verified
            </option>

            <option value="no">
              Not Verified
            </option>
          </select>
        </Field>

        <Field label="Shipping Status">
          <select
            value={
              data.shippingStatus ||
              "in-production"
            }
            onChange={(e) =>
              setField(
                "shippingStatus",
                e.target.value
              )
            }
            className={INPUT_CLASS}
          >
            <option value="in-production">
              In Production
            </option>

            <option value="shipped">
              Shipped
            </option>

            <option value="delivered">
              Delivered
            </option>
          </select>
        </Field>

        <Field label="Open Time">
          <input
            value={
              data.openTime || ""
            }
            onChange={(e) =>
              setField(
                "openTime",
                e.target.value
              )
            }
            className={INPUT_CLASS}
          />
        </Field>

        <Field label="Close Time">
          <input
            value={
              data.closeTime || ""
            }
            onChange={(e) =>
              setField(
                "closeTime",
                e.target.value
              )
            }
            className={INPUT_CLASS}
          />
        </Field>
      </FormSection>

      <FormSection title="Automation">
        <Field
          label="Auto Keywords"
          full
        >
          <input
            value={
              data.autoKeywords ||
              ""
            }
            onChange={(e) =>
              setField(
                "autoKeywords",
                e.target.value
              )
            }
            className={INPUT_CLASS}
          />
        </Field>

        <Field
          label="AI Keyword Suggestions"
          full
        >
          <textarea
            rows={3}
            value={
              data.aiKeywordSuggestions ||
              ""
            }
            onChange={(e) =>
              setField(
                "aiKeywordSuggestions",
                e.target.value
              )
            }
            className={INPUT_CLASS}
          />
        </Field>
      </FormSection>

<FormSection title="Payment & Subscription">

  {/* =====================================================
      PLAN TYPE
  ====================================================== */}

  <Field label="Plan Type">
    <input
      value={
        data.planType ||
        data.planName ||
        "Smart"
      }
      onChange={(e) =>
        setField(
          "planType",
          e.target.value
        )
      }
      className={INPUT_CLASS}
    />
  </Field>


  {/* =====================================================
      PAYMENT METHOD
  ====================================================== */}

  <Field label="Payment Method / Gateway">
    <select
      value={
        normalizeGateway(
          data.paymentGateway
        ) || ""
      }
      onChange={(e) => {
        const gateway =
          e.target.value;

        setField(
          "paymentGateway",
          gateway
        );

        /*
         * Test mode is controlled by
         * testAccessDays instead of
         * normal plan billing cycle.
         */
        if (
          gateway === "TEST_MODE"
        ) {
          setField(
            "billingCycle",
            "test"
          );
        }
      }}
      className={INPUT_CLASS}
    >
      <option value="">
        Not selected
      </option>

      <option value="RAZORPAY">
        Razorpay / Online
      </option>

      <option value="CASH_MODE">
        Cash
      </option>

      <option value="TEST_MODE">
        Test Mode
      </option>
    </select>
  </Field>


  {/* =====================================================
      NORMAL PLAN BILLING
      CASH + RAZORPAY
  ====================================================== */}

  {normalizeGateway(
    data.paymentGateway
  ) !== "TEST_MODE" && (
    <Field label="Billing Cycle">
      <select
        value={
          data.billingCycle ||
          "halfyearly"
        }
        onChange={(e) =>
          updateCycle(
            e.target.value
          )
        }
        className={INPUT_CLASS}
      >

        <option value="halfyearly">
          Half-Yearly
        </option>

        <option value="yearly">
          Yearly
        </option>

        <option value="biennial">
          Two-Year
        </option>

        <option value="triennial">
          Three-Year
        </option>

      </select>
    </Field>
  )}


  {/* =====================================================
      TEST MODE ACCESS
  ====================================================== */}

  {normalizeGateway(
    data.paymentGateway
  ) === "TEST_MODE" && (
    <Field label="Test Access Duration">
      <select
        value={
          data.testAccessDays ||
          "3"
        }
        onChange={(e) =>
          setField(
            "testAccessDays",
            Number(
              e.target.value
            )
          )
        }
        className={INPUT_CLASS}
      >

        <option value="3">
          3 Days
        </option>

        <option value="4">
          4 Days
        </option>

        <option value="5">
          5 Days
        </option>

        <option value="7">
          7 Days
        </option>

        <option value="15">
          15 Days
        </option>

        <option value="30">
          30 Days
        </option>

      </select>
    </Field>
  )}


  {/* =====================================================
      PERIOD START
  ====================================================== */}

  <Field label="Current Period Start">
    <input
      type="date"
      value={
        data.currentPeriodStart ||
        ""
      }
      onChange={(e) =>
        updateStart(
          e.target.value
        )
      }
      className={INPUT_CLASS}
    />
  </Field>


  {/* =====================================================
      PERIOD END
  ====================================================== */}

  <Field label="Current Period End">
    <input
      type="date"
      value={
        data.currentPeriodEnd ||
        ""
      }
      readOnly
      disabled
      className={`${INPUT_CLASS} bg-slate-100 cursor-not-allowed`}
    />
  </Field>


  {/* =====================================================
      SUBSCRIPTION STATUS
  ====================================================== */}

  <Field label="Subscription Status">
    <select
      value={
        data.subscriptionStatus ||
        "inactive"
      }
      onChange={(e) =>
        setField(
          "subscriptionStatus",
          e.target.value
        )
      }
      className={INPUT_CLASS}
    >

      <option value="active">
        Active
      </option>

      <option value="inactive">
        Inactive
      </option>

    </select>
  </Field>


  {/* =====================================================
      PAYMENT STATUS
  ====================================================== */}

  <Field label="Payment Status">
    <select
      value={
        data.paymentStatus ||
        "pending"
      }
      onChange={(e) =>
        setField(
          "paymentStatus",
          e.target.value
        )
      }
      className={INPUT_CLASS}
    >

      <option value="success">
        Success / Paid
      </option>

      <option value="pending">
        Pending
      </option>

    </select>
  </Field>


  {/* =====================================================
      PAID AMOUNT
  ====================================================== */}

  <Field label="Paid Amount (₹)">
    <input
      type="number"
      min="0"
      step="0.01"
      value={
        data.paidAmount ?? ""
      }
      onChange={(e) =>
        setField(
          "paidAmount",
          e.target.value
        )
      }
      className={INPUT_CLASS}
      placeholder="Enter actual amount received"
    />
  </Field>

</FormSection>

      <div className="flex items-center justify-end gap-2 pt-2">
        <button
          type="submit"
          disabled={actionLoading}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 text-white text-sm font-semibold disabled:opacity-60"
        >
          {actionLoading && (
            <Loader2
              size={15}
              className="animate-spin"
            />
          )}

          Save Business
        </button>
      </div>
    </form>
  );
}

function DetailsView({
  biz,
  plan,
  gateway,
  onInvoice,
}) {
  return (
    <div className="p-4 sm:p-6 space-y-5">
      <DetailSection title="Account & Owner">
        <DetailItem
          label="Owner Account Name"
          value={
            biz.userName ||
            biz.ownerName
          }
        />

        <DetailItem
          label="Owner Account Email"
          value={biz.userEmail}
        />

        <DetailItem
          label="User Role"
          value={
            biz.userRole ||
            "owner"
          }
        />

        <DetailItem
          label="User Created"
          value={formatDateTime(
            biz.userCreatedAt
          )}
        />
      </DetailSection>

      <DetailSection title="Business Information">
        <DetailItem
          label="Business Name"
          value={biz.businessName}
        />

        <DetailItem
          label="Owner Name"
          value={biz.ownerName}
        />

        <DetailItem
          label="Category ID"
          value={biz.categoryId}
        />

        <DetailItem
          label="Business Type"
          value={biz.businessType}
        />

        <DetailItem
          label="Marketing Code"
          value={biz.marketingCode}
        />

        <DetailItem
          label="Business ID"
          value={biz.id}
        />

        <DetailItem
          label="Slug"
          value={biz.slug}
          full
        />

        <DetailItem
          label="Description"
          value={biz.description}
          full
        />
      </DetailSection>

      <DetailSection title="Contact Information">
        <DetailItem
          label="Business Phone"
          value={biz.businessPhone}
        />

        <DetailItem
          label="Email Address"
          value={
            biz.emailAddress ||
            biz.userEmail
          }
        />
      </DetailSection>

      <DetailSection title="Social & Web">
        <UrlDetail
          label="Instagram"
          value={biz.instagramUrl}
        />

        <UrlDetail
          label="Facebook"
          value={biz.facebookUrl}
        />

        <UrlDetail
          label="Website"
          value={biz.websiteUrl}
        />
      </DetailSection>

      <DetailSection title="Location">
        <DetailItem
          label="Shipping Address"
          value={
            biz.shippingAddress
          }
          full
        />

        <DetailItem
          label="City"
          value={biz.city}
        />

        <DetailItem
          label="State"
          value={biz.state}
        />

        <DetailItem
          label="Pincode"
          value={
            biz.shippingPincode
          }
        />

        <UrlDetail
          label="Google Maps"
          value={biz.googleMapsUrl}
          full
        />

        <UrlDetail
          label="Google Review"
          value={biz.googleReviewUrl}
          full
        />
      </DetailSection>

      <DetailSection title="Business Status">
        <StatusRow
          label="Onboarded"
          value={
            <StatusBadge
              active={
                !!biz.isOnboarded
              }
            />
          }
        />

        <StatusRow
          label="Verified"
          value={
            <StatusBadge
              active={
                !!biz.isVerified
              }
              verified
            />
          }
        />

        <StatusRow
          label="Shipping"
          value={
            <ShippingBadge
              status={
                biz.shippingStatus
              }
            />
          }
        />

        <DetailItem
          label="Open Time"
          value={biz.openTime}
        />

        <DetailItem
          label="Close Time"
          value={
            biz.closeTime
          }
        />
      </DetailSection>

      <DetailSection title="Automation & AI">
        <DetailItem
          label="Auto Keywords"
          value={biz.autoKeywords}
          full
        />

        <DetailItem
          label="AI Keyword Suggestions"
          value={
            biz.aiKeywordSuggestions
          }
          full
        />
      </DetailSection>

      <DetailSection title="Payment & Subscription">
        <DetailItem
          label="Plan"
          value={plan.planName}
        />

        <DetailItem
          label="Billing Cycle"
          value={humanCycle(
            plan.cycle
          )}
        />

        <DetailItem
          label="Subscription Status"
          value={
            biz.subscriptionStatus
          }
        />

        <DetailItem
          label="Start Date"
          value={formatDate(
            plan.startDate
          )}
        />

        <DetailItem
          label="Expiry Date"
          value={formatDate(
            plan.endDate
          )}
        />

        <DetailItem
          label="Payment Status"
          value={
            biz.paymentStatus ||
            "pending"
          }
        />

        <StatusRow
          label="Payment Method"
          value={
            <GatewayBadge
              gateway={gateway}
            />
          }
        />

        <DetailItem
          label="Paid Amount"
          value={formatMoney(
            biz.paidAmount
          )}
        />

        <DetailItem
          label="Gateway Payment ID"
          value={
            biz.gatewayPaymentId
          }
          full
        />
      </DetailSection>

      <DetailSection title="System">
        <DetailItem
          label="Created At"
          value={formatDateTime(
            biz.createdAt
          )}
        />

        <DetailItem
          label="Updated At"
          value={formatDateTime(
            biz.updatedAt
          )}
        />

        <DetailItem
          label="Google Place ID"
          value={
            biz.googlePlaceId
          }
          full
        />
      </DetailSection>

      <div className="flex flex-col sm:flex-row gap-2 pt-1">
        <button
          type="button"
          onClick={onInvoice}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold"
        >
          <Eye size={15} />
          Preview Invoice
        </button>
      </div>
    </div>
  );
}

function DetailSection({
  title,
  children,
}) {
  return (
    <section className="border border-slate-200 rounded-2xl overflow-hidden bg-white">
      <div className="px-4 py-3 bg-slate-50 border-b border-slate-200">
        <h3 className="text-xs font-bold tracking-[0.14em] uppercase text-slate-600">
          {title}
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-4 p-4 sm:p-5">
        {children}
      </div>
    </section>
  );
}

function DetailItem({
  label,
  value,
  full = false,
}) {
  return (
    <div
      className={
        full ? "sm:col-span-2" : ""
      }
    >
      <p className="text-[10px] uppercase tracking-wider font-bold text-slate-400">
        {label}
      </p>

      <p className="text-sm font-semibold text-slate-800 mt-1 break-words whitespace-pre-wrap">
        {displayText(value)}
      </p>
    </div>
  );
}

function UrlDetail({
  label,
  value,
  full = false,
}) {
  const url = String(
    value || ""
  ).trim();

  return (
    <div
      className={
        full ? "sm:col-span-2" : ""
      }
    >
      <p className="text-[10px] uppercase tracking-wider font-bold text-slate-400">
        {label}
      </p>

      {url ? (
        <a
          href={
            url.startsWith("http")
              ? url
              : `https://${url}`
          }
          target="_blank"
          rel="noopener noreferrer"
          className="mt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-blue-600 hover:underline break-all"
        >
          <Globe size={13} />
          {url}
        </a>
      ) : (
        <p className="text-sm text-slate-400 mt-1">
          Not provided
        </p>
      )}
    </div>
  );
}

function displayText(value) {
  if (
    value === null ||
    value === undefined ||
    value === ""
  ) {
    return "Not provided";
  }

  return String(value);
}

function StatusRow({
  label,
  value,
}) {
  return (
    <div className="flex items-center justify-between gap-3 sm:col-span-2 border-b border-slate-100 pb-3 last:border-b-0 last:pb-0">
      <p className="text-sm font-semibold text-slate-600">
        {label}
      </p>

      {value}
    </div>
  );
}

function Field({
  label,
  required = false,
  full = false,
  children,
}) {
  return (
    <div
      className={
        full ? "sm:col-span-2" : ""
      }
    >
      <label className="block text-xs font-semibold text-slate-500 mb-1.5">
        {label}{" "}
        {required && (
          <span className="text-red-500">
            *
          </span>
        )}
      </label>

      {children}
    </div>
  );
}

function FormSection({
  title,
  children,
}) {
  return (
    <section>
      <div className="flex items-center gap-2 mb-3 pb-2 border-b border-slate-100">
        <div className="w-1.5 h-5 rounded-full bg-blue-600" />

        <h3 className="text-sm font-bold text-slate-800">
          {title}
        </h3>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {children}
      </div>
    </section>
  );
}

function Modal({
  open,
  title,
  onClose,
  children,
}) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[100] bg-slate-950/40 backdrop-blur-sm p-4 flex items-center justify-center">
      <div className="w-full max-w-lg bg-white rounded-2xl shadow-2xl border border-slate-200 overflow-hidden">
        <div className="flex items-center justify-between gap-4 p-4 border-b border-slate-100">
          <h3 className="text-base font-bold text-slate-900">
            {title}
          </h3>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-lg hover:bg-slate-100 text-slate-500"
          >
            <X size={18} />
          </button>
        </div>

        <div className="p-5">
          {children}
        </div>
      </div>
    </div>
  );
}

function ActionButton({
  children,
  onClick,
  title,
  danger = false,
}) {
  return (
    <button
      type="button"
      title={title}
      onClick={onClick}
      className={`p-0 rounded-lg transition-colors ${
        danger
          ? "text-slate-400 hover:text-red-600 hover:bg-red-50"
          : "text-slate-400 hover:text-blue-600 hover:bg-blue-50"
      }`}
    >
      {children}
    </button>
  );
}

function MiniInfo({
  label,
  value,
}) {
  return (
    <div>
      <p className="text-[10px] uppercase tracking-wider text-slate-400 font-bold">
        {label}
      </p>

      <p className="text-xs font-semibold text-slate-800 mt-1 break-words">
        {displayText(value)}
      </p>
    </div>
  );
}
function getBusinessLogoUrl(url) {
  if (!url || typeof url !== "string") {
    return "";
  }

  const value = url.trim();

  if (
    !value ||
    value.startsWith("data:image/")
  ) {
    return "";
  }

  try {
    const parsed = new URL(value);

    const pathname = parsed.pathname;

    // Preserve the correct Cloudflare R2 object path.
    if (
      pathname.includes(
        "/brandsync-posts/businessLogo/"
      )
    ) {
      // Refresh the cache-busting version without changing
      // the actual R2 object key.
      parsed.searchParams.set(
        "v",
        String(Date.now())
      );

      return parsed.toString();
    }

    // Support older URLs missing the brandsync-posts prefix.
    if (
      pathname.includes("/businessLogo/")
    ) {
      const logoPath = pathname.substring(
        pathname.indexOf("/businessLogo/")
      );

      parsed.pathname =
        `/brandsync-posts${logoPath}`;

      parsed.searchParams.set(
        "v",
        String(Date.now())
      );

      return parsed.toString();
    }

    return parsed.toString();
  } catch {
    return value;
  }
}
function BusinessLogo({
  src,
  error = false,
  onError,
  small = false,
}) {
  const [failed, setFailed] =
    useState(false);

  const logoUrl = useMemo(
    () => getBusinessLogoUrl(src),
    [src]
  );

  useEffect(() => {
    setFailed(false);
  }, [logoUrl]);

  const isFailed =
    Boolean(error) || failed;

  return (
    <div
      className={`${
        small
          ? "h-11 w-11"
          : "h-16 w-16"
      } rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-center overflow-hidden shrink-0`}
    >
      {logoUrl && !isFailed ? (
        <img
          src={logoUrl}
          alt="Business logo"
          className="w-full h-full object-contain"
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onError={() => {
            console.error(
              "BUSINESS LOGO FAILED:",
              logoUrl
            );

            setFailed(true);

            onError?.();
          }}
        />
      ) : (
        <Store
          className="text-slate-400"
          size={
            small ? 20 : 28
          }
        />
      )}
    </div>
  );
}
function StatusBadge({
  active,
  verified = false,
}) {
  return active ? (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-emerald-50 text-emerald-700 border border-emerald-100">
      <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />

      {verified
        ? "Verified"
        : "Active"}
    </span>
  ) : (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold bg-slate-50 text-slate-500 border border-slate-200">
      <span className="h-1.5 w-1.5 rounded-full bg-slate-400" />

      {verified
        ? "Not Verified"
        : "Inactive"}
    </span>
  );
}

function ShippingBadge({
  status,
}) {
  const value = String(
    status ||
      "in-production"
  ).toLowerCase();

  const cls =
    value === "delivered"
      ? "bg-blue-50 text-blue-700 border-blue-100"
      : value === "shipped"
        ? "bg-emerald-50 text-emerald-700 border-emerald-100"
        : "bg-amber-50 text-amber-700 border-amber-100";

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold border ${cls}`}
    >
      <Package size={12} />

      {value.replaceAll(
        "-",
        " "
      )}
    </span>
  );
}

function GatewayBadge({
  gateway,
  compact = false,
}) {
  const normalized =
    normalizeGateway(gateway);

  let label = "Not provided";
  let Icon = CreditCard;

  let classes =
    "bg-slate-50 text-slate-600 border-slate-200";

  if (
    normalized ===
    "CASH_MODE"
  ) {
    label = "Cash";
    Icon = Banknote;

    classes =
      "bg-amber-50 text-amber-700 border-amber-100";
  } else if (
    normalized ===
    "RAZORPAY"
  ) {
    label =
      "Razorpay / Online";

    classes =
      "bg-blue-50 text-blue-700 border-blue-100";
  } else if (
    normalized ===
    "TEST_MODE"
  ) {
    label = "Test Mode";

    classes =
      "bg-violet-50 text-violet-700 border-violet-100";
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 ${
        compact
          ? "px-2 py-1 text-[10px]"
          : "px-2.5 py-1 text-xs"
      } rounded-full font-semibold border ${classes}`}
    >
      <Icon
        size={
          compact ? 11 : 12
        }
      />

      {label}
    </span>
  );
}

function EmptyState() {
  return (
    <div className="bg-white border border-slate-200 rounded-2xl p-12 text-center shadow-sm">
      <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center mx-auto">
        <Store
          size={22}
          className="text-slate-400"
        />
      </div>

      <h3 className="text-base font-bold text-slate-900 mt-4">
        No owner businesses
        found
      </h3>

      <p className="text-sm text-slate-500 mt-1 max-w-md mx-auto">
        The API returned no businesses
        linked to users whose role is owner.
      </p>
    </div>
  );
}

function LoadingSkeleton() {
  return (
    <div className="space-y-4 animate-pulse">
      <div className="flex items-end justify-between">
        <div className="space-y-2">
          <div className="h-3 w-24 bg-slate-200 rounded" />
          <div className="h-7 w-40 bg-slate-200 rounded" />
          <div className="h-3 w-72 bg-slate-100 rounded" />
        </div>

        <div className="h-9 w-24 bg-slate-100 rounded-xl" />
      </div>

      <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
        <div className="h-12 bg-slate-50 border-b border-slate-200" />

        {[1, 2, 3, 4, 5].map(
          (i) => (
            <div
              key={i}
              className="p-5 border-b border-slate-100 flex gap-4"
            >
              <div className="h-11 w-11 rounded-xl bg-slate-100" />

              <div className="flex-1 space-y-2">
                <div className="h-3 w-48 bg-slate-200 rounded" />
                <div className="h-3 w-28 bg-slate-100 rounded" />
              </div>

              <div className="h-3 w-28 bg-slate-100 rounded" />
              <div className="h-3 w-24 bg-slate-100 rounded" />
            </div>
          )
        )}
      </div>
    </div>
  );
}