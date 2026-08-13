import React from "react";
import "./account-manager.css";
import AccountManagerHeader from "./account-manager-common/account-manager-header";
import AccountManagerContent from "./account-manager-content/account-manager-content";
function AccountManager() {
  return (
    <div className="account-manager">
      <AccountManagerHeader title={"Account Manager"} />
      <AccountManagerContent />
    </div>
  );
}

export default AccountManager;
