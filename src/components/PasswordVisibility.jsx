import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";

function PasswordVisibility() {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);
  const [password, setPassword] = useState("");

  const togglePasswordVisibility = () => {
    setIsPasswordVisible((prev) => !prev);
  };

  return (
    // Container
    <section className="w-full max-w-3xl p-5 bg-container-bg border border-border rounded-3xl shadow-container">
      {/* Title */}
      <h1 className="text-3xl text-center font-bold sm:text-4xl">
        Password <span className="text-primary-light">Visibility</span>
      </h1>

      {/* Password input section */}
      <section className="pt-4">
        <div>
          <label
            htmlFor="password"
            className="mb-2 block text-lg font-semibold"
          >
            Password
          </label>

          <div className="flex items-center overflow-hidden border border-border rounded-2xl bg-input-bg transition-colors focus-within:border-border-focus focus-within:ring-2 focus-within:ring-primary/20">
            <input
              id="password"
              type={isPasswordVisible ? "text" : "password"}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              placeholder="Enter your password"
              className="min-w-0 flex-1 bg-transparent px-3 text-base text-text-primary outline-none placeholder:text-text-muted"
            />

            <button
              type="button"
              onClick={togglePasswordVisibility}
              className="flex shrink-0 items-center justify-center border-l border-border px-5 py-4 text-text-secondary transition-colors hover:text-primary-light focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-primary"
            >
              {isPasswordVisible ? <EyeOff size={23} /> : <Eye size={23} />}
            </button>
          </div>
        </div>
      </section>
    </section>
  );
}

export default PasswordVisibility;
