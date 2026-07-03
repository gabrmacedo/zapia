type InputProps = {
  type?: string;
  placeholder?: string;
};

export function Input({
  type = "text",
  placeholder,
}: InputProps) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      className="w-full rounded-xl border border-gray-300 px-4 py-3 outline-none focus:border-blue-600"
    />
  );
}