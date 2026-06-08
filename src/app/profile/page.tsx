"use client";
 
import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import type { User } from "@/types/user";
import styles from "./profile.module.css";
 
// ---- Mock data — thay bằng fetch từ API thực tế ----
const MOCK_USER: User = {
  id: "usr_01HXYZ123456",
  idGoogle: "108234567890123456789",
  email: "nguyenvana@gmail.com",
  status: "active",
  avatar: "https://lh3.googleusercontent.com/a/default-user=s96-c",
  fullName: "Nguyễn Văn A",
  firstName: "Văn A",
  lastName: "Nguyễn",
};
// ----------------------------------------------------
 
const STATUS_LABEL: Record<User["status"], string> = {
  active: "Hoạt động",
  inactive: "Không hoạt động",
  banned: "Bị khóa",
};
 
const STATUS_CLASS: Record<User["status"], string> = {
  active: styles.statusActive,
  inactive: styles.statusInactive,
  banned: styles.statusBanned,
};
 
function Field({ label, value }: { label: string; value?: string }) {
  return (
    <div className={styles.field}>
      <span className={styles.fieldLabel}>{label}</span>
      <span className={styles.fieldValue}>{value || <em className={styles.empty}>—</em>}</span>
    </div>
  );
}
 
export default function ProfilePage() {
  const router = useRouter();
  const user = MOCK_USER; // TODO: thay bằng hook fetch user từ API
  const [imgError, setImgError] = useState(false);
 
  const initials = `${user.lastName?.[0] ?? ""}${user.firstName?.[0] ?? ""}`.toUpperCase();
 
  const handleLogout = () => {
    // TODO: gọi API logout, clear cookie/token
    router.push("/login");
  };
 
  return (
    <div className={styles.wrapper}>
      <div className={styles.bgGlow} aria-hidden="true" />
 
      <div className={styles.container}>
        {/* Header */}
        <div className={styles.topBar}>
          <div className={styles.brand}>
            <svg width="22" height="22" viewBox="0 0 28 28" fill="none">
              <rect width="12" height="12" rx="3" fill="#4f8ef7" />
              <rect x="16" width="12" height="12" rx="3" fill="#4f8ef7" opacity="0.5" />
              <rect y="16" width="12" height="12" rx="3" fill="#4f8ef7" opacity="0.5" />
              <rect x="16" y="16" width="12" height="12" rx="3" fill="#4f8ef7" opacity="0.25" />
            </svg>
            <span className={styles.brandText}>AuthApp</span>
          </div>
          <button className={styles.logoutBtn} onClick={handleLogout} type="button">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
              <polyline points="16 17 21 12 16 7" />
              <line x1="21" y1="12" x2="9" y2="12" />
            </svg>
            Đăng xuất
          </button>
        </div>
 
        {/* Profile card */}
        <div className={styles.card}>
          {/* Avatar + Name section */}
          <div className={styles.hero}>
            <div className={styles.avatarWrap}>
              {user.avatar && !imgError ? (
                <Image
                  src={user.avatar}
                  alt={user.fullName}
                  width={88}
                  height={88}
                  className={styles.avatarImg}
                  onError={() => setImgError(true)}
                />
              ) : (
                <div className={styles.avatarFallback}>{initials}</div>
              )}
              <span className={`${styles.statusDot} ${STATUS_CLASS[user.status]}`} title={STATUS_LABEL[user.status]} />
            </div>
 
            <div className={styles.heroInfo}>
              <h1 className={styles.fullName}>{user.fullName}</h1>
              <p className={styles.email}>{user.email}</p>
              <span className={`${styles.statusBadge} ${STATUS_CLASS[user.status]}`}>
                {STATUS_LABEL[user.status]}
              </span>
            </div>
          </div>
 
          {/* Divider */}
          <div className={styles.divider} />
 
          {/* Info fields */}
          <div className={styles.section}>
            <h2 className={styles.sectionTitle}>Thông tin tài khoản</h2>
            <div className={styles.fields}>
              <Field label="ID hệ thống" value={user.id} />
              <Field label="Google ID" value={user.idGoogle} />
              <Field label="Email" value={user.email} />
              <Field label="Họ" value={user.lastName} />
              <Field label="Tên" value={user.firstName} />
              <Field label="Họ và tên" value={user.fullName} />
              <Field label="Trạng thái" value={STATUS_LABEL[user.status]} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}