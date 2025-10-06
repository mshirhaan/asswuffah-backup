import { useRef } from "react";
import styles from "./FormControl.module.css";

interface FormControlProps {
  label: string;
  name: string;
  type: string;
  onChange: (value: any) => void;
}

const FormControl: React.FC<FormControlProps> = ({
  label,
  name,
  type,
  onChange,
}) => {
    const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement | null>(null);

  const handleChange = () => {
    if (inputRef.current) {
      const newValue = inputRef.current.value;
      onChange(newValue);
    }
  };

  return (
    <div className={styles.formControl}>
      <label htmlFor={name}>{label}</label>
      {type != "textarea" && (
        <input type={type} id={name} name={name} ref={inputRef as React.Ref<HTMLInputElement>} onChange={handleChange} />
      )}

      {type == "textarea" && (
        <textarea
          id={name}
          name={name}
          ref={inputRef as React.Ref<HTMLTextAreaElement>}
          onChange={handleChange}
        />
      )}
    </div>
  );
};

export default FormControl;
