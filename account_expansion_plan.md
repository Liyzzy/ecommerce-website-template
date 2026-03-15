# Account Dashboard Expansion Plan

The goal is to separate the personal brand/identity ("Profile") from the technical and security aspects ("Settings"). This follows modern UX patterns found in premium e-commerce sites.

## Proposed Structure

### 1. **Edit Profile** (`/account/profile`)
Focuses on how the user is represented in the Sabah Treasures community.
- **Profile Picture**: [NEW] Ability to upload an avatar stored in Sanity.
- **Display Name**: First and Last name.
- **Bio / About**: A short description for a more personal touch.
- **Location**: Specific region in Sabah they are from or interested in (e.g., Kota Kinabalu, Sandakan).

### 2. **Account Settings** (`/account/settings`)
Focuses on security, privacy, and account-level preferences.
- **Security**: Change password with current password verification.
- **Email Preferences**: Toggle newsletter and marketing notifications.
- **Data & Privacy**: Option to download data or request account deletion.
- **Language/Currency**: Display preferences for the shop.

---

## Proposed Changes

### [Component] Sanity Backend
Update the user data structure to support new features.

#### [MODIFY] [user.ts](file:///c:/Users/User/Documents/MyProjects/Website_Projects/revision-ecommerce-template-demo/src/sanity/schemas/user.ts)
- Add `image` field (type: 'image').
- Add `bio` field (type: 'text').
- Add `newsletter` field (type: 'boolean').

---

### [Component] Frontend & Routing
Create distinct pages and specialized UI components.

#### [NEW] [profile/page.tsx](file:///c:/Users/User/Documents/MyProjects/Website_Projects/revision-ecommerce-template-demo/src/app/account/profile/page.tsx)
Create a beautiful, dedicated profile editing page with an image uploader.

#### [MODIFY] [settings/page.tsx](file:///c:/Users/User/Documents/MyProjects/Website_Projects/revision-ecommerce-template-demo/src/app/account/settings/page.tsx)
Refactor this page to focus purely on security and preferences.

#### [NEW] [ImageUpload.tsx](file:///c:/Users/User/Documents/MyProjects/Website_Projects/revision-ecommerce-template-demo/src/components/ui/ImageUpload.tsx)
A premium UI component for handling drag-and-drop or click-to-upload for profile pictures.

---

### [Component] API Layer
Handle new server-side logic.

#### [NEW] [upload-image/route.ts](file:///c:/Users/User/Documents/MyProjects/Website_Projects/revision-ecommerce-template-demo/src/app/api/user/upload-image/route.ts)
Handle the binary upload to Sanity's asset system and link it to the user document.

#### [NEW] [update-password/route.ts](file:///c:/Users/User/Documents/MyProjects/Website_Projects/revision-ecommerce-template-demo/src/app/api/user/update-password/route.ts)
Verify the old password using `bcryptjs` before allowing a new one to be set.

## Verification Plan

### Manual Verification
1. Navigate to "Edit Profile" and upload a JPG/PNG; verify it shows up instantly.
2. Update the Bio and verify it saves to Sanity.
3. Attempt to change password with a wrong "Current Password" and ensure it fails.
4. Verify the new password allows login after logging out.
