import React, { useState } from 'react';
import { 
  Briefcase, 
  Users, 
  UserCircle, 
  TrendingUp, 
  ShieldCheck, 
  UploadCloud, 
  Sparkles,
  FileText,
  Copy,
  Check,
  MessageSquarePlus,
  RefreshCw
} from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import { Occupation, AgeGroup, Gender, ClientTendency, ConsultationProduct, FormData } from './types';
import { generateConsultationScript } from './services/geminiService';
import IconAvatar from './components/IconAvatar';
import FormSelect from './components/FormSelect';
import RadioGroup from './components/RadioGroup';

const App: React.FC = () => {
  const [formData, setFormData] = useState<FormData>({
    occupation: Occupation.OFFICE_WORKER,
    ageGroup: AgeGroup.TWENTIES,
    gender: Gender.MALE,
    tendency: ClientTendency.RISK_AVERSE,
    product: ConsultationProduct.COMPREHENSIVE,
    details: '',
    image: null
  });

  const [script, setScript] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [copied, setCopied] = useState<boolean>(false);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData(prev => ({ ...prev, image: e.target.files![0] }));
    }
  };

  const handleGenerate = async () => {
    setLoading(true);
    setError(null);
    setScript('');
    
    // Smooth scroll to result on mobile
    if (window.innerWidth < 768) {
        setTimeout(() => {
            const resultElement = document.getElementById('script-result');
            resultElement?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
    }

    try {
      const result = await generateConsultationScript(formData);
      setScript(result);
    } catch (err) {
      setError('스크립트 생성에 실패했습니다. API 키를 확인하거나 잠시 후 다시 시도해주세요.');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    if (script) {
      navigator.clipboard.writeText(script);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col md:flex-row font-sans">
      {/* Sidebar / Input Area */}
      <div className="w-full md:w-[420px] bg-white border-r border-gray-200 shadow-xl z-20 flex flex-col h-auto md:h-screen sticky top-0 md:static">
        <div className="p-6 md:p-8 overflow-y-auto custom-scrollbar flex-1">
          <header className="mb-8">
            <div className="flex items-center gap-2 mb-2 text-indigo-600">
              <Sparkles className="w-6 h-6" />
              <h1 className="text-2xl font-bold tracking-tight">InsureAI</h1>
            </div>
            <p className="text-gray-500 text-sm font-medium">상위 1% 설계사를 위한 AI 상담 비서</p>
          </header>

          <div className="space-y-6">
            {/* Dynamic Avatar Preview Card */}
            <div className="relative group overflow-hidden rounded-2xl bg-gradient-to-br from-indigo-50 to-white border border-indigo-100 p-6 transition-all duration-300 hover:shadow-md">
              <div className="absolute top-0 right-0 -mt-4 -mr-4 w-24 h-24 bg-indigo-100 rounded-full opacity-50 blur-xl group-hover:scale-150 transition-transform"></div>
              
              <div className="flex items-center gap-5 relative z-10">
                <IconAvatar occupation={formData.occupation} gender={formData.gender} />
                <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                        <span className="px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-indigo-100 text-indigo-700">Client Profile</span>
                    </div>
                    <p className="font-bold text-gray-800 text-lg">{formData.occupation}</p>
                    <div className="flex items-center text-sm text-gray-500 gap-2 mt-0.5">
                        <span>{formData.ageGroup}</span>
                        <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                        <span>{formData.gender}</span>
                    </div>
                </div>
              </div>
            </div>

            <div className="space-y-5">
                <FormSelect
                label="직업 (Occupation)"
                icon={<Briefcase className="w-4 h-4 text-gray-400" />}
                value={formData.occupation}
                options={Object.values(Occupation)}
                onChange={(val) => setFormData({ ...formData, occupation: val })}
                />

                <RadioGroup
                label="나이대"
                icon={<Users className="w-4 h-4 text-gray-400" />}
                value={formData.ageGroup}
                options={Object.values(AgeGroup)}
                onChange={(val) => setFormData({ ...formData, ageGroup: val })}
                />

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <UserCircle className="w-4 h-4 text-gray-400" />
                    성별
                    </label>
                    <div className="flex gap-2 p-1 bg-gray-100 rounded-lg">
                    {Object.values(Gender).map((g) => (
                        <button
                        key={g}
                        onClick={() => setFormData({...formData, gender: g})}
                        className={`flex-1 py-2 text-sm font-medium rounded-md transition-all duration-200 ${
                            formData.gender === g 
                            ? 'bg-white text-indigo-600 shadow-sm' 
                            : 'text-gray-500 hover:text-gray-700'
                        }`}
                        >
                        {g}
                        </button>
                    ))}
                    </div>
                </div>

                <FormSelect
                label="고객 성향"
                icon={<TrendingUp className="w-4 h-4 text-gray-400" />}
                value={formData.tendency}
                options={Object.values(ClientTendency)}
                onChange={(val) => setFormData({ ...formData, tendency: val })}
                />

                <FormSelect
                label="상담 분야"
                icon={<ShieldCheck className="w-4 h-4 text-gray-400" />}
                value={formData.product}
                options={Object.values(ConsultationProduct)}
                onChange={(val) => setFormData({ ...formData, product: val })}
                />

                <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                        <MessageSquarePlus className="w-4 h-4 text-gray-400" />
                        기타 요청사항 (선택)
                    </label>
                    <textarea
                        className="w-full bg-white border border-gray-300 rounded-xl px-4 py-3 text-sm text-gray-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all shadow-sm resize-none h-24 placeholder-gray-400 leading-relaxed"
                        placeholder="예: 3년 전 갑상선 수술 이력 있음. 예산은 15만원 이내로 희망."
                        value={formData.details}
                        onChange={(e) => setFormData({...formData, details: e.target.value})}
                    />
                </div>

                <div>
                <label className="block text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                    <UploadCloud className="w-4 h-4 text-gray-400" />
                    보장분석 자료 (선택)
                </label>
                <div className="relative group border-2 border-dashed border-gray-300 rounded-xl p-6 hover:border-indigo-500 hover:bg-indigo-50/50 transition-all text-center cursor-pointer">
                    <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                    />
                    {formData.image ? (
                    <div className="flex flex-col items-center gap-2 text-green-600">
                        <div className="bg-green-100 p-2 rounded-full">
                            <Check className="w-5 h-5" />
                        </div>
                        <span className="text-sm font-medium truncate max-w-[200px]">{formData.image.name}</span>
                    </div>
                    ) : (
                    <div className="flex flex-col items-center gap-2 text-gray-500 group-hover:text-indigo-600 transition-colors">
                        <UploadCloud className="w-8 h-8 opacity-50" />
                        <div className="text-xs">
                        <p className="font-medium">이미지 업로드</p>
                        <p className="opacity-70 mt-1">증권 분석 자동화</p>
                        </div>
                    </div>
                    )}
                </div>
                </div>
            </div>
          </div>
          
          <div className="sticky bottom-0 bg-white pt-4 mt-2 border-t border-gray-100 z-30 pb-4 md:pb-0 px-6 md:px-8 -mx-6 md:-mx-8">
            <button
                onClick={handleGenerate}
                disabled={loading}
                className={`w-full py-4 px-6 rounded-xl text-white font-bold text-lg shadow-lg shadow-indigo-200 transition-all flex items-center justify-center gap-2 transform active:scale-[0.98] ${
                loading
                    ? 'bg-indigo-400 cursor-not-allowed'
                    : 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-xl hover:-translate-y-0.5'
                }`}
            >
                {loading ? (
                <>
                    <RefreshCw className="animate-spin w-5 h-5" />
                    <span>분석 중...</span>
                </>
                ) : (
                <>
                    <Sparkles className="w-5 h-5" />
                    <span>스크립트 생성하기</span>
                </>
                )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content / Result Area */}
      <div className="flex-1 h-auto md:h-screen flex flex-col bg-slate-50 relative overflow-hidden" id="script-result">
        {/* Background Decorative Elements */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
            <div className="absolute top-10 right-10 w-96 h-96 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob"></div>
            <div className="absolute bottom-10 left-10 w-96 h-96 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-50 animate-blob animation-delay-2000"></div>
        </div>

        <div className="flex-1 flex flex-col relative z-10 p-4 md:p-8 md:h-screen md:overflow-y-auto custom-scrollbar">
          <div className="max-w-4xl mx-auto w-full bg-white rounded-2xl shadow-sm border border-gray-200/60 min-h-[500px] flex flex-col">
            
            {/* Result Header */}
            <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-white/80 backdrop-blur-md sticky top-0 z-20 rounded-t-2xl">
              <div className="flex items-center gap-3">
                <div className="bg-indigo-50 p-2 rounded-lg">
                    <FileText className="w-5 h-5 text-indigo-600" />
                </div>
                <div>
                    <h2 className="text-lg font-bold text-gray-800">AI 상담 스크립트</h2>
                    <p className="text-xs text-gray-500 hidden md:block">고객 맞춤형 시나리오가 생성되었습니다</p>
                </div>
              </div>
              {script && (
                <button
                  onClick={handleCopy}
                  className={`text-xs font-medium px-4 py-2 rounded-full border transition-all flex items-center gap-1.5 ${
                    copied 
                      ? 'bg-green-500 text-white border-green-500 shadow-md scale-105' 
                      : 'bg-white text-gray-600 border-gray-200 hover:border-indigo-300 hover:text-indigo-600'
                  }`}
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  {copied ? '복사 완료!' : '전체 복사'}
                </button>
              )}
            </div>
            
            {/* Result Content */}
            <div className="flex-1 p-6 md:p-12">
              {loading ? (
                <div className="flex flex-col items-center justify-center h-full min-h-[400px] space-y-8 animate-fade-in">
                  <div className="relative">
                    <div className="w-20 h-20 border-4 border-indigo-100 rounded-full animate-spin"></div>
                    <div className="w-20 h-20 border-4 border-t-indigo-600 rounded-full animate-spin absolute top-0 left-0"></div>
                    <Sparkles className="w-8 h-8 text-indigo-500 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 animate-pulse" />
                  </div>
                  <div className="text-center space-y-2">
                    <h3 className="text-xl font-bold text-gray-800">최적의 시나리오를 구상 중입니다</h3>
                    <p className="text-gray-500">고객 성향: {formData.tendency} | 직업: {formData.occupation}</p>
                    <p className="text-sm text-indigo-500 animate-pulse">잠시만 기다려주세요...</p>
                  </div>
                </div>
              ) : error ? (
                <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-red-500">
                  <div className="bg-red-50 p-4 rounded-full mb-4">
                    <RefreshCw className="w-8 h-8" />
                  </div>
                  <p className="mb-2 font-bold text-lg">생성 실패</p>
                  <p className="text-sm text-gray-600 mb-6">{error}</p>
                  <button onClick={handleGenerate} className="px-6 py-2 bg-red-100 text-red-700 rounded-lg hover:bg-red-200 transition-colors font-medium">
                    다시 시도하기
                  </button>
                </div>
              ) : script ? (
                <article className="prose prose-lg prose-indigo max-w-none 
                    prose-headings:text-gray-900 prose-headings:font-bold 
                    prose-h1:text-3xl prose-h1:border-b-2 prose-h1:border-indigo-100 prose-h1:pb-4 prose-h1:mb-10
                    prose-h2:text-2xl prose-h2:mt-12 prose-h2:mb-6 prose-h2:text-indigo-800 prose-h2:flex prose-h2:items-center prose-h2:gap-3
                    prose-h3:text-xl prose-h3:text-gray-800 prose-h3:mt-8 prose-h3:mb-4
                    prose-p:text-gray-700 prose-p:leading-8 prose-p:mb-6
                    prose-strong:text-indigo-700 prose-strong:bg-indigo-50 prose-strong:px-1.5 prose-strong:py-0.5 prose-strong:rounded prose-strong:font-bold
                    prose-ul:my-6 prose-li:my-3
                    prose-blockquote:bg-gray-50 prose-blockquote:border-l-4 prose-blockquote:border-indigo-500 prose-blockquote:py-4 prose-blockquote:px-6 prose-blockquote:rounded-r-xl prose-blockquote:text-gray-700 prose-blockquote:font-medium prose-blockquote:not-italic prose-blockquote:my-8 prose-blockquote:shadow-sm
                    ">
                  <ReactMarkdown
                    components={{
                        // Custom styling for headers to add decorative elements if needed
                        h1: ({node, ...props}) => <h1 {...props} />,
                        // Style blockquotes to look like script dialogue or notes
                        blockquote: ({node, ...props}) => (
                            <div className="transform transition-all duration-300 hover:translate-x-1">
                                <blockquote {...props} />
                            </div>
                        ),
                        li: ({node, ...props}) => (
                            <li className="flex items-start gap-3 my-3 text-gray-700 leading-relaxed" {...props}>
                                <div className="mt-2 w-1.5 h-1.5 bg-indigo-500 rounded-full flex-shrink-0 shadow-sm" />
                                <span className="flex-1">{props.children}</span>
                            </li>
                        )
                    }}
                  >
                    {script}
                  </ReactMarkdown>
                </article>
              ) : (
                <div className="flex flex-col items-center justify-center h-full min-h-[400px] text-gray-400">
                  <div className="bg-gradient-to-br from-gray-50 to-white p-8 rounded-full mb-6 border border-gray-100 shadow-sm">
                    <Sparkles className="w-16 h-16 text-indigo-200" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-700 mb-2">상담 준비를 시작해보세요</h3>
                  <p className="text-gray-500 max-w-md text-center leading-relaxed">
                    왼쪽 패널에서 고객 정보를 입력하고 <br/>
                    <span className="text-indigo-600 font-semibold">"스크립트 생성하기"</span> 버튼을 눌러주세요.
                  </p>
                  
                  <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-4 w-full max-w-2xl opacity-70">
                    <div className="bg-white p-4 rounded-xl border border-gray-100 text-center text-xs shadow-sm">
                        <div className="font-bold text-gray-700 mb-1">🎯 맞춤형 전략</div>
                        성향별 최적화된 화법
                    </div>
                    <div className="bg-white p-4 rounded-xl border border-gray-100 text-center text-xs shadow-sm">
                        <div className="font-bold text-gray-700 mb-1">📸 이미지 분석</div>
                        증권 사진 자동 인식
                    </div>
                    <div className="bg-white p-4 rounded-xl border border-gray-100 text-center text-xs shadow-sm">
                        <div className="font-bold text-gray-700 mb-1">💡 거절 처리</div>
                        전문적인 대응 매뉴얼
                    </div>
                  </div>
                </div>
              )}
            </div>
            
            {/* Footer Tip */}
            {script && (
                <div className="p-4 bg-gray-50 rounded-b-2xl border-t border-gray-100 text-center">
                    <p className="text-xs text-gray-500 flex items-center justify-center gap-2">
                        <Sparkles className="w-3 h-3 text-indigo-400" />
                        Tip: 이 스크립트는 가이드라인입니다. 상황에 맞춰 유연하게 대처하세요.
                    </p>
                </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;