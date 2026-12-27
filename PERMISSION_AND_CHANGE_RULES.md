# Hemant Interior Website — Permission, Change Control & Rollback Rules

## 1. Strict Permission & Scope Rules

1. **Permission First — No Unnecessary Changes**
   - Every modification to this website (`index.html`, `styles.css`, `script.js`, `images/`, `videos/`, or any other file) must be made **strictly according to the owner's explicit permission**.
   - Nothing unnecessary may be added, removed, or redesigned.

2. **Touch Only What Is Permitted**
   - Once the owner gives permission for specific items, **only those exact items** will be changed.
   - All other sections, text, images, colors, layout, and functionality must remain untouched.

3. **Before & After Communication Protocol**
   - **Before making changes:** Clearly state what has been understood from the owner's request and confirm the exact scope.
   - **After finishing changes:** Provide a clear, easy-to-understand summary of what was updated and how to verify it.

---

## 2. Version History & Rollback Guide

This project uses **Git** for version control so you can safely switch back to any previous version at any time.

### Available Versions
- **`v1.0`** — Original Hemant Interior website (Mumbai, Mira Road, Bhayandar, Thane; BWP only; original 4 project tabs).
- **`v2.0`** — Updated website with:
  - Expanded service areas (added **Navi Mumbai, Pune, Maharashtra, Goa**).
  - Updated materials to include **both BWR plywood and BWP marine plywood**.
  - Dedicated, isolated project categories (**Kitchen**, **Wardrobe**, **Living Room**, **Workstation**, **Turnkey**).
  - Added **Complete Site Video Walkthroughs** section (`#videos`).
  - Added this `PERMISSION_AND_CHANGE_RULES.md` file.

### How to Roll Back to Any Previous Version
Open PowerShell or Terminal inside `d:\hermant website for customer` and run:

- **To view all saved versions:**
  ```powershell
  git tag -l
  git log --oneline
  ```

- **To temporarily preview v1.0 (Original Website):**
  ```powershell
  git checkout v1.0
  ```

- **To return to the latest version (v2.0):**
  ```powershell
  git checkout master
  ```

- **To permanently restore v1.0 as your main version:**
  ```powershell
  git reset --hard v1.0
  ```
