import React, { useEffect, useState } from "react";
import { EditFilled, UserAddOutlined } from "@ant-design/icons";
import { Button, Drawer, Input, Select, Spin, Tooltip } from "antd";
import axios from "axios";
import { UserRecord } from "./account-manager-constant";
import { END_POINTS } from "@/constants/EndPoints";
import { getAccountId } from "@/lib/auth";
// import { END_POINTS } from "../../../utilities/EndPoint";
// import { getAccountId } from "../../../utilities/common-utility";

const { Option } = Select;

interface Props {
  row?: UserRecord;
  onSuccess: (res: any) => void;
}

const AccountManagerAddUsers: React.FC<Props> = ({ row, onSuccess }) => {
  const [open, setOpen] = useState(false);
  const [firstName, setFirstName] = useState<string>("");
  const [lastName, setLastName] = useState<string>("");
  const [mobileNumber, setMobileNumber] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [role, setRole] = useState<string>("");
  const [createUserSpinner, setCreateUserSpinner] = useState(false);

  useEffect(() => {
    if (row?.email) {
      setFirstName(row.firstName);
      setLastName(row.lastName);
      setMobileNumber(row.mobileNumber);
      setEmail(row.email);
      setRole(row.role);
    }
  }, [row]);

  const showDrawer = () => setOpen(true);
  const onClose = () => setOpen(false);

  const addNewUser = () => {
    setCreateUserSpinner(true);
    const accountId = getAccountId();
    const url = END_POINTS.ACCOUNT_MANAGER_USERS_SAVE_API;

    const payload = {
      ...row,
      firstName,
      lastName,
      mobileNumber,
      email,
      role,
      account: { id: accountId },
    };

    axios
      .post(url, payload)
      .then((res) => {
        setCreateUserSpinner(false);
        onClose();
        onSuccess(res);
      })
      .catch(() => setCreateUserSpinner(false));
  };

  return (
    <>
      <Button
        icon={row?.email ? <EditFilled /> : <UserAddOutlined />}
        type={row?.email ? "default" : "primary"}
        onClick={showDrawer}
        size="small"
      />

      <Drawer
        zIndex={4000}
        title={row?.email ? "Edit User" : "Add User"}
        placement="right"
        onClose={onClose}
        open={open}
        className="create-users-drawer"
      >
        <div className="users-drawer-content">
          <div className="drawer-form-field">
            <label>First Name</label>
            <Input value={firstName} onChange={(e) => setFirstName(e.target.value)} />
          </div>
          <div className="drawer-form-field">
            <label>Last Name</label>
            <Input value={lastName} onChange={(e) => setLastName(e.target.value)} />
          </div>
          <div className="drawer-form-field">
            <label>Number</label>
            <Input value={mobileNumber} onChange={(e) => setMobileNumber(e.target.value)} />
          </div>
          <div className="drawer-form-field">
            <label>Email ID</label>
            <Input value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className="drawer-form-field">
            <label>Role</label>
            <Select value={role} onChange={(value) => setRole(value)} className="role-dropdown">
              <Option value="ProgramManager">ProgramManager</Option>
              <Option value="ProjectManager">ProjectManager</Option>
              <Option value="Engineer">Engineer</Option>
            </Select>
          </div>
        </div>
        <Spin spinning={createUserSpinner}>
          <Button className="create-users-btn" onClick={addNewUser} type="primary">
            {row?.email ? "Save Changes" : "Create User"}
          </Button>
        </Spin>
      </Drawer>
    </>
  );
};

export default AccountManagerAddUsers;