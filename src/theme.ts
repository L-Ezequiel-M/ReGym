export const palette = {
  light: {
    ocean: {
      background: '#F3F6FA', surface: '#FFFFFF', surfaceSoft: '#EAF0F7', text: '#182433', muted: '#607187', line: '#DCE5EF',
      blue: '#2859D3', blueSoft: '#E9F0FF', primary: '#2859D3', accent: '#12A6A6', accentSoft: '#E2F7F5', green: '#16866C', greenSoft: '#E6F6F1', red: '#B54755', chart: '#3976E8',
    },
    violet: {
      background: '#F6F4FA', surface: '#FFFFFF', surfaceSoft: '#EDE8F5', text: '#241D2E', muted: '#6F647D', line: '#E1DAEA',
      blue: '#704CA7', blueSoft: '#F0E9FA', primary: '#6D47A7', accent: '#B26ED1', accentSoft: '#F7EAF9', green: '#16866C', greenSoft: '#E6F6F1', red: '#B54755', chart: '#835CC3',
    },
    green: {
      background: '#F6FAF7', surface: '#FFFFFF', surfaceSoft: '#ECFDF5', text: '#1F2937', muted: '#5C6B63', line: '#DDE7E1',
      blue: '#047857', blueSoft: '#D1FAE5', primary: '#059669', primaryHover: '#047857', accent: '#059669', accentSoft: '#A7F3D0', green: '#047857', greenSoft: '#ECFDF5', red: '#B54755', chart: '#059669',
    },
    orange: {
      background: '#FFF8F2', surface: '#FFFFFF', surfaceSoft: '#FFF1E6', text: '#1C2430', muted: '#667085', line: '#F1DFC9',
      blue: '#C2410C', blueSoft: '#FED7AA', primary: '#EA580C', primaryHover: '#C2410C', accent: '#EA580C', accentSoft: '#FED7AA', green: '#16A34A', greenSoft: '#DCFCE7', red: '#B54755', chart: '#EA580C',
    },
    turquoise: {
      background: '#F4F8FA', surface: '#FFFFFF', surfaceSoft: '#EAF3F5', text: '#102A43', muted: '#627D98', line: '#D9E3E8',
      blue: '#0F4C81', blueSoft: '#D9F0F3', primary: '#0F4C81', primaryHover: '#0C3B66', accent: '#14B8A6', accentSoft: '#CCFBF1', green: '#0F766E', greenSoft: '#CCFBF1', red: '#B54755', chart: '#14B8A6',
    },
  },
  dark: {
    ocean: {
      background: '#101821', surface: '#17212D', surfaceSoft: '#202D3B', text: '#EDF3F9', muted: '#A6B4C5', line: '#334252',
      blue: '#82AAFF', blueSoft: '#263957', primary: '#2859D3', accent: '#52D6D0', accentSoft: '#1E3B40', green: '#62D6B0', greenSoft: '#1C3A34', red: '#F08C97', chart: '#82AAFF',
    },
    violet: {
      background: '#14111B', surface: '#1D1926', surfaceSoft: '#2A2437', text: '#F1ECF8', muted: '#B8ADC9', line: '#40374F',
      blue: '#B99AF1', blueSoft: '#332845', primary: '#68449E', accent: '#D099EA', accentSoft: '#392A42', green: '#62D6B0', greenSoft: '#1C3A34', red: '#F08C97', chart: '#B99AF1',
    },
    green: {
      background: '#101A14', surface: '#18231C', surfaceSoft: '#23332A', text: '#EAF4ED', muted: '#A7B9AC', line: '#34483B',
      blue: '#86D6B1', blueSoft: '#203A2D', primary: '#10B981', primaryHover: '#34D399', accent: '#34D399', accentSoft: '#254A38', green: '#86D6B1', greenSoft: '#203A2D', red: '#F08C97', chart: '#34D399',
    },
    orange: {
      background: '#1A1511', surface: '#251D17', surfaceSoft: '#34271E', text: '#F6EEE7', muted: '#C0B2A6', line: '#49382B',
      blue: '#FFAD72', blueSoft: '#432B1F', primary: '#F97316', primaryHover: '#FB923C', accent: '#FB923C', accentSoft: '#49301F', green: '#4ADE80', greenSoft: '#1F3A29', red: '#F08C97', chart: '#FFAD72',
    },
    turquoise: {
      background: '#101922', surface: '#172430', surfaceSoft: '#203341', text: '#EAF4F7', muted: '#A5BAC5', line: '#334A58',
      blue: '#7FC6D3', blueSoft: '#203D49', primary: '#267C9A', primaryHover: '#369CB4', accent: '#4DD6C4', accentSoft: '#20443F', green: '#72D9C7', greenSoft: '#1D3C3A', red: '#F08C97', chart: '#4DD6C4',
    },
  },
} as const;

export type ColorPaletteName = keyof (typeof palette)['light'];
export type Palette = (typeof palette)['light']['ocean'];
