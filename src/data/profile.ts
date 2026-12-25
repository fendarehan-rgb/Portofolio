/**
 * Personal biodata. Edit values here; no layout component needs to change.
 * Anything still in [ISI …] is a placeholder.
 */
export interface Profile {
  name: string
  nickname: string
  birthDate: string
  birthPlace: string
  location: string
  education: Array<{ level: string; school: string; major: string }>
  experience: string[]
  activities: string[]
  skills: string[]
  interests: string[]
  portrait: {
    normal: string
    alternate: string
    alt: string
  }
}

export const profile: Profile = {
  name: '[ISI NAMA]',
  nickname: '[ISI NAMA PANGGILAN]',
  birthDate: '[ISI TANGGAL LAHIR]',
  birthPlace: '[ISI TEMPAT LAHIR]',
  location: '[ISI DOMISILI]',
  education: [{ level: '[ISI PENDIDIKAN]', school: '[ISI SEKOLAH]', major: '[ISI JURUSAN]' }],
  experience: ['[ISI PENGALAMAN]'],
  activities: ['[ISI ORGANISASI / KEGIATAN]'],
  skills: ['[ISI SKILL]'],
  interests: ['[ISI MINAT]'],
  // Files live in public/images/. Both must share the same size, crop and pose (4:5).
  portrait: {
    normal: `${import.meta.env.BASE_URL}images/portrait-normal.webp`,
    alternate: `${import.meta.env.BASE_URL}images/portrait-spiderman.webp`,
    alt: 'Portrait of [ISI NAMA]',
  },
}
