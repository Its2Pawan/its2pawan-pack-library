import {getCatalog} from '../../lib/catalog';
export const dynamic='force-static';
export function GET(){
 const items=getCatalog();
 return Response.json({repo:'Its2Pawan/assets-library-packs',branch:'main',count:items.length,items});
}
