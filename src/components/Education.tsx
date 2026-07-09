import { GraduationCap, Award } from 'lucide-react';

const Education = () => {
  return (
    <section id="education" className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row gap-12">
          {/* Education Section */}
          <div className="flex-1">
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-bca/10 text-bca rounded-xl">
                <GraduationCap size={28} />
              </div>
              <h2 className="text-3xl font-bold text-slate-900">Education</h2>
            </div>
            
            <div className="space-y-6">
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100">
                <h3 className="text-xl font-bold text-slate-900">Universitas Gunadarma</h3>
                <p className="text-bca font-medium mt-1">Computer Science Education</p>
                <div className="text-slate-500 text-sm mt-3 flex items-center gap-2">
                  <span className="bg-white px-2 py-1 rounded-md border border-slate-200">Higher Education</span>
                </div>
              </div>
            </div>
          </div>

          {/* Certifications Section */}
          <div className="flex-1">
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 bg-bca/10 text-bca rounded-xl">
                <Award size={28} />
              </div>
              <h2 className="text-3xl font-bold text-slate-900">Certifications</h2>
            </div>
            
            <div className="space-y-6">
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 flex items-start gap-4 hover:border-bca/30 transition-colors">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm flex-shrink-0 border border-slate-100 text-bca">
                  <Award size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Cloud Practitioner Essentials (Belajar Dasar AWS Cloud)</h3>
                  <p className="text-slate-500 text-sm mt-1">Dicoding Indonesia</p>
                </div>
              </div>
              
              <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 flex items-start gap-4 hover:border-bca/30 transition-colors">
                <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-sm flex-shrink-0 border border-slate-100 text-bca">
                  <Award size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-900">Belajar Dasar Pemrograman Web</h3>
                  <p className="text-slate-500 text-sm mt-1">Dicoding Indonesia (HTML, CSS)</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
