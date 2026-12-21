"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { 
  Terminal, 
  ArrowRight, 
  ShieldCheck, 
  Check, 
  AlertCircle, 
  Building2, 
  Mail, 
  Lock, 
  User, 
  Sparkles,
  Eye,
  EyeOff,
  Github
} from "lucide-react";

export default function SignupPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [companyName, setCompanyName] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [teamSize, setTeamSize] = useState("1-10");
  const [isLoading, setIsLoading] = useState(false);
  const [termsAccepted, setTermsAccepted] = useState(true);

  // Business email validation check for public consumer domains
  const consumerDomains = ["gmail.com", "yahoo.com", "hotmail.com", "outlook.com", "icloud.com", "aol.com"];
  const emailDomain = email.includes("@") ? email.split("@")[1]?.toLowerCase().trim() : "";
  const isConsumerDomain = emailDomain && consumerDomains.includes(emailDomain);
  const isCustomDomain = emailDomain && !consumerDomains.includes(emailDomain) && emailDomain.includes(".");

  // Password strength calculation
  const getPasswordStrength = () => {
    if (!password) return 0;
    let score = 0;
    if (password.length >= 8) score += 25;
    if (/[A-Z]/.test(password)) score += 25;
    if (/[0-9]/.test(password)) score += 25;
    if (/[^A-Za-z0-9]/.test(password)) score += 25;
    return score;
  };

  const strength = getPasswordStrength();

  const handleSignup = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate AWS Cognito signup / onboarding redirect
    setTimeout(() => {
      setIsLoading(false);
      router.push("/dashboard?onboarding=true");
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 bg-grid-pattern flex flex-col justify-between selection:bg-indigo-500 selection:text-white">
      {/* Header */}
      <header className="w-full border-b border-slate-800/80 bg-slate-950/80 backdrop-blur-md px-6 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-600 text-white shadow-md shadow-indigo-600/30">
            <Terminal className="h-4 w-4" />
          </div>
          <span className="text-lg font-bold text-white">
            Docu<span className="text-indigo-400">Pulse</span>
          </span>
        </Link>
        <div className="text-xs text-slate-400">
          Already have a team account?{" "}
          <Link href="/login" className="text-indigo-400 font-semibold hover:underline">
            Sign In &rarr;
          </Link>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-1 flex items-center justify-center px-4 py-12 sm:px-6 lg:px-8">
        <div className="w-full max-w-md space-y-8">
          {/* Header text */}
          <div className="text-center">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/10 px-3 py-1 text-xs font-semibold text-indigo-400 border border-indigo-500/20 mb-3">
              <Sparkles className="h-3 w-3" />
              14-Day Free Enterprise Trial
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Create your DocuPulse workspace
            </h1>
            <p className="text-xs sm:text-sm text-slate-400 mt-2">
              Automate API documentation and synthetic integration tests directly in your CI/CD.
            </p>
          </div>

          {/* Card Form */}
          <div className="rounded-2xl border border-slate-800 bg-slate-900/90 backdrop-blur-xl p-6 sm:p-8 shadow-2xl">
            {/* Quick OAuth Button */}
            <button
              onClick={() => {
                setIsLoading(true);
                setTimeout(() => router.push("/dashboard"), 800);
              }}
              className="w-full flex items-center justify-center gap-2 rounded-xl border border-slate-700 bg-slate-800/80 px-4 py-2.5 text-xs font-semibold text-white hover:bg-slate-700/80 transition-colors"
            >
              <Github className="h-4 w-4" />
              <span>Sign up with GitHub Enterprise</span>
            </button>

            <div className="my-6 flex items-center gap-3">
              <div className="flex-1 border-t border-slate-800" />
              <span className="text-[11px] font-mono uppercase text-slate-500">
                or work email
              </span>
              <div className="flex-1 border-t border-slate-800" />
            </div>

            <form onSubmit={handleSignup} className="space-y-4">
              {/* Full Name */}
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Full Name
                </label>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                    <User className="h-4 w-4" />
                  </div>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Alex Chen"
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                </div>
              </div>

              {/* Business Email */}
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <label className="block text-xs font-medium text-slate-300">
                    Business Email
                  </label>
                  {isCustomDomain && (
                    <span className="text-[10px] font-semibold text-emerald-400 flex items-center gap-1">
                      <Check className="h-3 w-3" /> Validated Domain
                    </span>
                  )}
                </div>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                    <Mail className="h-4 w-4" />
                  </div>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@company.com"
                    className={`w-full rounded-lg border bg-slate-950 pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:ring-1 ${
                      isConsumerDomain
                        ? "border-amber-500/80 focus:border-amber-500 focus:ring-amber-500"
                        : isCustomDomain
                        ? "border-emerald-500/60 focus:border-emerald-500 focus:ring-emerald-500"
                        : "border-slate-700 focus:border-indigo-500 focus:ring-indigo-500"
                    }`}
                  />
                </div>

                {/* Validation message for custom domain */}
                {isConsumerDomain && (
                  <div className="mt-1.5 flex items-start gap-1.5 text-[11px] text-amber-400 bg-amber-500/10 p-2 rounded border border-amber-500/20">
                    <AlertCircle className="h-3.5 w-3.5 mt-0.5 flex-shrink-0" />
                    <span>
                      Notice: Corporate custom domains (e.g. <code>@company.com</code>) are recommended to enable AWS IAM team policies.
                    </span>
                  </div>
                )}
              </div>

              {/* Company Name & Team Size */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Company Name
                  </label>
                  <div className="relative">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                      <Building2 className="h-4 w-4" />
                    </div>
                    <input
                      type="text"
                      required
                      value={companyName}
                      onChange={(e) => setCompanyName(e.target.value)}
                      placeholder="Acme Corp"
                      className="w-full rounded-lg border border-slate-700 bg-slate-950 pl-9 pr-3 py-2 text-xs text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-slate-300 mb-1.5">
                    Team Size
                  </label>
                  <select
                    value={teamSize}
                    onChange={(e) => setTeamSize(e.target.value)}
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 px-3 py-2 text-xs text-white focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  >
                    <option value="1-10">1-10 Developers</option>
                    <option value="11-50">11-50 Developers</option>
                    <option value="51-200">51-200 Developers</option>
                    <option value="200+">200+ Enterprise</option>
                  </select>
                </div>
              </div>

              {/* Password */}
              <div>
                <label className="block text-xs font-medium text-slate-300 mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3 text-slate-500">
                    <Lock className="h-4 w-4" />
                  </div>
                  <input
                    type={showPassword ? "text" : "password"}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Min 8 chars (letters, digits, symbol)"
                    className="w-full rounded-lg border border-slate-700 bg-slate-950 pl-9 pr-10 py-2 text-xs text-white placeholder-slate-500 focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-500 hover:text-slate-300"
                  >
                    {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                  </button>
                </div>

                {/* Password Strength Meter */}
                {password.length > 0 && (
                  <div className="mt-2 space-y-1">
                    <div className="flex items-center justify-between text-[10px] text-slate-400">
                      <span>Password Strength</span>
                      <span className={strength >= 75 ? "text-emerald-400 font-semibold" : strength >= 50 ? "text-amber-400" : "text-rose-400"}>
                        {strength >= 75 ? "Strong" : strength >= 50 ? "Medium" : "Weak"}
                      </span>
                    </div>
                    <div className="h-1.5 w-full rounded-full bg-slate-800 overflow-hidden">
                      <div
                        className={`h-full transition-all duration-300 ${
                          strength >= 75 ? "bg-emerald-500" : strength >= 50 ? "bg-amber-500" : "bg-rose-500"
                        }`}
                        style={{ width: `${strength}%` }}
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Terms Checkbox */}
              <div className="flex items-start gap-2 pt-1">
                <input
                  type="checkbox"
                  id="terms"
                  checked={termsAccepted}
                  onChange={(e) => setTermsAccepted(e.target.checked)}
                  className="mt-0.5 rounded border-slate-700 bg-slate-950 text-indigo-600 focus:ring-indigo-500 focus:ring-offset-slate-950"
                />
                <label htmlFor="terms" className="text-[11px] text-slate-400 leading-tight">
                  I accept the{" "}
                  <span className="text-slate-300 hover:underline">Terms of Service</span> and{" "}
                  <span className="text-slate-300 hover:underline">Bedrock Security Agreement</span>.
                </label>
              </div>

              {/* Submit CTA */}
              <button
                type="submit"
                disabled={isLoading || !termsAccepted}
                className="w-full flex items-center justify-center gap-2 rounded-xl bg-indigo-600 py-2.5 text-xs font-bold text-white shadow-lg shadow-indigo-600/30 hover:bg-indigo-500 active:scale-95 disabled:bg-slate-800 disabled:text-slate-500 transition-all duration-200"
              >
                {isLoading ? (
                  <span className="inline-flex items-center gap-2">
                    <span className="h-3.5 w-3.5 animate-spin rounded-full border-2 border-white border-t-transparent" />
                    Provisioning Bedrock Sandbox...
                  </span>
                ) : (
                  <>
                    <span>Create Workspace</span>
                    <ArrowRight className="h-4 w-4" />
                  </>
                )}
              </button>
            </form>
          </div>

          {/* Security footnote */}
          <div className="flex items-center justify-center gap-2 text-center text-xs text-slate-400">
            <ShieldCheck className="h-4 w-4 text-emerald-400" />
            <span>Powered by Amazon Bedrock &bull; Built for AWS PrivateLink</span>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="py-4 text-center text-xs text-slate-400 border-t border-slate-900">
        &copy; {new Date().getFullYear()} DocuPulse. Inquiries: muffasirkhan@docupulse.tech
      </footer>
    </div>
  );
}
