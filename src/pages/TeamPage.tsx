import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { Calendar, GraduationCap, Languages, Award } from 'lucide-react';
import { TEAM_MEMBERS } from '../data/clinicData';
import { MediaVisual } from '../components/MediaVisual';

export function TeamPage() {
  return (
    <div className="py-12 lg:py-16 overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <header className="max-w-3xl space-y-4">
          <p className="text-sm font-semibold text-[#1749D1]">
            Our Team · Fictional Demo Profiles
          </p>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#20232B]">
            Collaborative specialists dedicated to gentle, lasting dentistry.
          </h1>
          <p className="text-base sm:text-lg text-[#20232B]/75 leading-relaxed">
            At Neo Dental, prosthodontists, orthodontists, endodontists, and pediatric clinicians collaborate under one roof so complex cases stay seamless.
          </p>
          <p className="text-xs text-[#20232B]/60">
            Demo Disclosure: All clinician names, biographies, degrees, and experience figures shown below are fictional demonstration profiles.
          </p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {TEAM_MEMBERS.map((member, idx) => (
            <motion.article
              key={member.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="group bg-white rounded-3xl overflow-hidden border border-[#20232B]/10 hover:border-[#1749D1]/35 transition-colors grid grid-cols-1 sm:grid-cols-12"
            >
              <div className="sm:col-span-5 min-w-0 w-full aspect-[3/4] sm:aspect-auto sm:min-h-[320px] bg-[#EEF3FC] overflow-hidden">
                <MediaVisual
                  visualType="photo"
                  imageSrc={member.imageSrc}
                  imageAlt={`Editorial portrait of ${member.name}`}
                  className="h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                />
              </div>

              <div className="sm:col-span-7 min-w-0 p-7 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <div>
                    <p className="text-xs font-semibold text-[#1749D1]">{member.role}</p>
                    <h2 className="text-2xl font-bold text-[#20232B] mt-1">{member.name}</h2>
                    <p className="text-sm font-medium text-[#20232B]/75 mt-1">
                      {member.specialization}
                    </p>
                  </div>

                  <p className="text-sm text-[#20232B]/75 leading-relaxed">{member.bio}</p>

                  <dl className="space-y-2 pt-2 text-xs text-[#20232B]/70">
                    <div className="flex items-start gap-2">
                      <Award className="w-4 h-4 text-[#FF8959] shrink-0 mt-0.5" />
                      <dd>{member.experience}</dd>
                    </div>
                    <div className="flex items-start gap-2">
                      <GraduationCap className="w-4 h-4 text-[#1749D1] shrink-0 mt-0.5" />
                      <dd>{member.education}</dd>
                    </div>
                    <div className="flex items-start gap-2">
                      <Languages className="w-4 h-4 text-[#1749D1] shrink-0 mt-0.5" />
                      <dd>Languages: {member.languages}</dd>
                    </div>
                  </dl>
                </div>

                <div className="pt-4 border-t border-[#20232B]/10">
                  <Link
                    to={`/book?doctor=${encodeURIComponent(member.name)}`}
                    className="inline-flex items-center gap-2 text-sm font-semibold text-[#1749D1] hover:text-[#1138A6] transition-colors"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Request Demo Consultation</span>
                  </Link>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </div>
  );
}
