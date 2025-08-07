import React from "react";
import { useLanguage, Language } from "../contexts/LanguageContext";
import { Globe } from "lucide-react";
import { cn } from "../lib/utils";

interface LanguageToggleProps {
  className?: string;
}

export const LanguageToggle: React.FC<LanguageToggleProps> = ({
  className,
}) => {
  const { language, setLanguage } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === "en" ? "ha" : "en");
  };

  return (
    <button
      onClick={toggleLanguage}
      className={cn(
        "flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors",
        "text-gray-700 hover:text-green-700 hover:bg-green-50",
        className,
      )}
      title={language === "en" ? "Switch to Hausa" : "Canza zuwa Turanci"}
    >
      <Globe className="h-4 w-4" />
      <span className="font-medium">{language === "en" ? "HA" : "EN"}</span>
    </button>
  );
};
