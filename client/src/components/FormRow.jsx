import React from "react";

const FormRow = ({
  type,
  name,
  labelText,
  defaultValue,
  onChange,
  required,
}) => {
  return (
    <div className="form-row">
      <label htmlFor={name} className="form-label">
        {labelText || name}
      </label>
      <input
        type={type}
        id={name}
        name={name}
        defaultValue={defaultValue || ""}
        onChange={onChange}
        className="form-input"
        required={required}
      />
    </div>
  );
};

export default FormRow;
