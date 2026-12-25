// Henter de få ikoner, mappen bruger, ud af @mdi/js, så kortet ikke skal have hele pakken med.
import fs from 'node:fs';
import * as mdi from '@mdi/js';
const navne = {
  brand: 'mdiFire', kulilte: 'mdiMoleculeCo', vand: 'mdiPipeLeak', stroem: 'mdiFlashOff', alarm: 'mdiAlarmLight',
  varme: 'mdiRadiatorDisabled', lys: 'mdiLightbulbOff', doer: 'mdiDoorClosedLock', internet: 'mdiWifiOff',
  skaerm: 'mdiMonitorOff', bil: 'mdiEvStation', ventilation: 'mdiFan', gas: 'mdiGasBurner', tag: 'mdiHomeRoof',
  telefon: 'mdiPhone', sted: 'mdiMapMarker', tilbage: 'mdiArrowLeft', blyant: 'mdiPencil', print: 'mdiPrinter',
  mobil: 'mdiCellphoneArrowDown', stop: 'mdiHandBackLeft', info: 'mdiInformation', pas: 'mdiAlert',
  flueben: 'mdiCheckBold', hjem: 'mdiHomeAlert', spoerg: 'mdiHelpCircle', pil: 'mdiChevronRight',
};
const linjer = Object.entries(navne).map(([k, n]) => {
  if (!mdi[n]) throw new Error('Mangler ' + n);
  return `  ${k}: '${mdi[n]}',`;
});
fs.writeFileSync(new URL('../src/ikoner.js', import.meta.url),
  '// Lavet af vaerktoej/ikoner.mjs. Material Design Icons (Pictogrammers, Apache 2.0).\nexport const IKONER = {\n' + linjer.join('\n') + '\n};\n');
