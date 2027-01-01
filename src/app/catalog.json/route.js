import {getCatalog} from '../../lib/catalog';
export const dynamic='force-static';
export function GET(){
 const items=getCatalog();
 return Response.json({repo:'Its2Pawan/its2pawan-pack-library',branch:'main',count:items.length,items});
}
