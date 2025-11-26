import React from 'react';
import { Briefcase, User, GraduationCap, HardHat, Stethoscope, ShoppingBag, Baby, Laptop } from 'lucide-react';
import { Occupation, Gender } from '../types';

interface IconAvatarProps {
  occupation: Occupation;
  gender: Gender;
}

const IconAvatar: React.FC<IconAvatarProps> = ({ occupation, gender }) => {
  const getIcon = () => {
    switch (occupation) {
      case Occupation.OFFICE_WORKER: return <Briefcase className="w-8 h-8" />;
      case Occupation.STUDENT: return <GraduationCap className="w-8 h-8" />;
      case Occupation.PROFESSIONAL: return <Stethoscope className="w-8 h-8" />; // Symbolizing specialized work
      case Occupation.FREELANCER: return <Laptop className="w-8 h-8" />;
      case Occupation.SELF_EMPLOYED: return <ShoppingBag className="w-8 h-8" />;
      case Occupation.HOUSEWIFE: return <Baby className="w-8 h-8" />;
      case Occupation.OTHER:
      default: return <User className="w-8 h-8" />;
    }
  };

  const getColors = () => {
    if (gender === Gender.MALE) return "bg-blue-100 text-blue-600";
    return "bg-rose-100 text-rose-600";
  };

  return (
    <div className={`flex items-center justify-center w-16 h-16 rounded-full ${getColors()} shadow-sm transition-all duration-300 transform hover:scale-105`}>
      {getIcon()}
    </div>
  );
};

export default IconAvatar;