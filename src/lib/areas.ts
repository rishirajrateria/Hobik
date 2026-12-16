export type Area = {
  slug: string;
  name: string;
  region: "Toronto" | "Peel" | "York" | "Halton" | "Durham" | "Hamilton" | "Niagara" | "Simcoe" | "Ottawa" | "Lanark" | "Leeds & Grenville" | "Stormont, Dundas & Glengarry" | "Prescott & Russell";
  /** Legacy position on the old stylised map (unused by the current coverage map). */
  map?: { x: number; y: number };
  intro: string;
  neighbourhoods: string[];
  homeTypes: string[];
  /** Heading above the community list. */
  label?: string;
};

export const areas: Area[] = [
  {
    slug: "toronto",
    name: "Toronto",
    region: "Toronto",
    map: { x: 55, y: 62 },
    intro:
      "From downtown condos to century homes in the Annex and Leslieville, Toronto has some of Canada's most varied housing. Our appraisers know the street-by-street differences that move value.",
    neighbourhoods: ["Downtown", "The Annex", "Leslieville", "Leaside", "High Park", "Rosedale", "Liberty Village", "The Beaches"],
    homeTypes: ["Condos", "Semi-detached", "Victorian & Edwardian homes", "Laneway & multiplex"],
  },
  {
    slug: "north-york",
    name: "North York",
    region: "Toronto",
    map: { x: 55, y: 48 },
    intro:
      "North York mixes Yonge-Sheppard condos, Bayview Village bungalows, custom rebuilds in Lansing and Willowdale, and commercial and industrial pockets around Downsview and Don Mills.",
    neighbourhoods: ["Willowdale", "Bayview Village", "Lansing", "Don Mills", "York Mills", "Bedford Park", "Newtonbrook", "Downsview"],
    homeTypes: ["Custom rebuilds", "Bungalows", "High-rise condos", "Townhomes"],
  },
  {
    slug: "scarborough",
    name: "Scarborough",
    region: "Toronto",
    map: { x: 70, y: 52 },
    intro:
      "Scarborough mixes post-war bungalows, bluffs-side homes and new townhome developments. We value each against true local comparables, not city-wide averages.",
    neighbourhoods: ["Agincourt", "Scarborough Bluffs", "Guildwood", "Malvern", "Wexford", "Birch Cliff", "Highland Creek"],
    homeTypes: ["Bungalows", "Back-splits", "Townhomes", "Condos"],
  },
  {
    slug: "etobicoke",
    name: "Etobicoke",
    region: "Toronto",
    map: { x: 40, y: 60 },
    intro:
      "Etobicoke ranges from lakeside condos in Humber Bay and estate homes in the Kingsway to the industrial and commercial corridors along the Queensway and in Rexdale.",
    neighbourhoods: ["The Kingsway", "Humber Bay", "Mimico", "Islington Village", "Long Branch", "Rexdale", "Markland Wood"],
    homeTypes: ["Estate homes", "Waterfront condos", "Bungalows", "Split-levels"],
  },
  {
    slug: "east-york",
    name: "East York",
    region: "Toronto",
    map: { x: 61, y: 56 },
    intro:
      "East York's compact bungalows and semis are prime candidates for renovation and second units. We make sure those upgrades are reflected in your value.",
    neighbourhoods: ["Leaside", "Thorncliffe Park", "Pape Village", "Woodbine Heights", "O'Connor-Parkview"],
    homeTypes: ["Bungalows", "Semis", "Renovated homes", "Duplexes"],
  },
  {
    slug: "mississauga",
    name: "Mississauga",
    region: "Peel",
    map: { x: 30, y: 66 },
    intro:
      "Mississauga covers lakefront Port Credit, executive homes in Lorne Park and fast-growing condo hubs around Square One. We appraise all of it.",
    neighbourhoods: ["Port Credit", "Lorne Park", "Erin Mills", "Meadowvale", "Streetsville", "City Centre", "Churchill Meadows"],
    homeTypes: ["Detached", "Condos", "Townhomes", "Executive homes"],
  },
  {
    slug: "brampton",
    name: "Brampton",
    region: "Peel",
    map: { x: 28, y: 46 },
    intro:
      "Brampton's newer subdivisions, legal basement apartments and multigenerational homes need an appraiser who understands income potential and local sales.",
    neighbourhoods: ["Springdale", "Castlemore", "Mount Pleasant", "Bramalea", "Heart Lake", "Credit Valley"],
    homeTypes: ["New detached", "Legal second units", "Semis", "Townhomes"],
  },
  {
    slug: "vaughan",
    name: "Vaughan",
    region: "York",
    map: { x: 45, y: 36 },
    intro:
      "From Kleinburg estates to Woodbridge and the Vaughan Metropolitan Centre condo boom, we value Vaughan homes against the right micro-market.",
    neighbourhoods: ["Woodbridge", "Maple", "Kleinburg", "Thornhill", "Concord", "Vaughan Metropolitan Centre"],
    homeTypes: ["Luxury estates", "Detached", "Condos", "Townhomes"],
  },
  {
    slug: "richmond-hill",
    name: "Richmond Hill",
    region: "York",
    map: { x: 56, y: 32 },
    intro:
      "Richmond Hill's sought-after school districts and large lots drive strong demand. We factor in lot size, rebuild potential and location within top school zones.",
    neighbourhoods: ["Bayview Hill", "Oak Ridges", "Mill Pond", "Jefferson", "Richmond Hill Centre", "South Richvale"],
    homeTypes: ["Detached", "Custom homes", "Townhomes", "Condos"],
  },
  {
    slug: "markham",
    name: "Markham",
    region: "York",
    map: { x: 67, y: 36 },
    intro:
      "Markham's mix of heritage Unionville homes, new builds and tech-corridor condos calls for careful comparable selection, which is exactly what we do.",
    neighbourhoods: ["Unionville", "Cornell", "Cathedraltown", "Berczy Village", "Markham Village", "Thornhill"],
    homeTypes: ["New builds", "Heritage homes", "Townhomes", "Condos"],
  },
  {
    slug: "oakville",
    name: "Oakville",
    region: "Halton",
    map: { x: 18, y: 76 },
    intro:
      "Oakville's lakeshore estates and established family neighbourhoods carry premium values. Our reports document the features that justify them.",
    neighbourhoods: ["Old Oakville", "Glen Abbey", "Bronte", "Joshua Creek", "River Oaks", "Morrison"],
    homeTypes: ["Luxury estates", "Detached", "Townhomes", "Condos"],
  },
  {
    slug: "burlington",
    name: "Burlington",
    region: "Halton",
    map: { x: 9, y: 82 },
    intro:
      "Burlington buyers pay for lake and escarpment access. We value downtown condos, Aldershot bungalows and Millcroft family homes with precise local data.",
    neighbourhoods: ["Downtown Burlington", "Aldershot", "Millcroft", "Alton Village", "Roseland", "Tyandaga"],
    homeTypes: ["Detached", "Bungalows", "Condos", "Townhomes"],
  },
  {
    slug: "milton",
    name: "Milton",
    region: "Halton",
    map: { x: 12, y: 60 },
    intro:
      "One of Canada's fastest-growing towns, Milton is dominated by newer subdivisions where small differences in model and lot shape value.",
    neighbourhoods: ["Willmott", "Hawthorne Village", "Ford", "Beaty", "Old Milton", "Cobban"],
    homeTypes: ["New detached", "Semis", "Townhomes"],
  },
  {
    slug: "pickering",
    name: "Pickering",
    region: "Durham",
    map: { x: 79, y: 50 },
    intro:
      "Pickering's lakefront Bay Ridges, established Amberlea and new Seaton communities each trade differently. We use the right comparables for each.",
    neighbourhoods: ["Bay Ridges", "Amberlea", "Seaton", "Liverpool", "Rosebank", "Duffin Heights"],
    homeTypes: ["Detached", "New builds", "Townhomes"],
  },
  {
    slug: "ajax",
    name: "Ajax",
    region: "Durham",
    map: { x: 84, y: 48 },
    intro:
      "Ajax offers family homes close to the lake and GO line. We appraise everything from waterfront properties to newer north Ajax subdivisions.",
    neighbourhoods: ["Pickering Village", "South Ajax", "Northwest Ajax", "Riverside", "Central Ajax"],
    homeTypes: ["Detached", "Semis", "Townhomes"],
  },
  {
    slug: "whitby",
    name: "Whitby",
    region: "Durham",
    map: { x: 89, y: 44 },
    intro:
      "Whitby's Brooklin growth and historic downtown give it a wide spread of values. We pin down exactly where your home sits.",
    neighbourhoods: ["Brooklin", "Port Whitby", "Williamsburg", "Rolling Acres", "Blue Grass Meadows"],
    homeTypes: ["Detached", "New builds", "Bungalows"],
  },
  {
    slug: "oshawa",
    name: "Oshawa",
    region: "Durham",
    map: { x: 94, y: 40 },
    intro:
      "Oshawa remains one of the GTA's more affordable markets, popular with first-time buyers and investors. We value income suites and renovations accurately.",
    neighbourhoods: ["Windfields", "Kedron", "Taunton", "Centennial", "McLaughlin", "Lakeview"],
    homeTypes: ["Detached", "Duplexes", "Bungalows", "Townhomes"],
  },
  {
    slug: "newmarket",
    name: "Newmarket",
    region: "York",
    map: { x: 58, y: 16 },
    intro:
      "Newmarket's historic Main Street homes and family subdivisions attract commuters seeking space. We appraise both with local sales evidence.",
    neighbourhoods: ["Stonehaven", "Glenway", "Summerhill Estates", "Woodland Hill", "Old Main Street"],
    homeTypes: ["Detached", "Townhomes", "Heritage homes"],
  },
  {
    slug: "aurora",
    name: "Aurora",
    region: "York",
    map: { x: 55, y: 22 },
    intro:
      "Aurora's estate lots and established neighbourhoods command strong prices. Our reports document lot size, finishes and location premiums.",
    neighbourhoods: ["Aurora Highlands", "Bayview Wellington", "Hills of St. Andrew", "Aurora Village", "Aurora Grove"],
    homeTypes: ["Estate homes", "Detached", "Townhomes"],
  },
  {
    slug: "hamilton",
    name: "Hamilton",
    region: "Hamilton",
    map: { x: 4, y: 90 },
    intro:
      "Hamilton's character homes, escarpment views and growing investor demand make careful valuation essential. We cover the lower city, Mountain and Stoney Creek.",
    neighbourhoods: ["Westdale", "Durand", "Locke Street", "Stoney Creek", "Ancaster", "Hamilton Mountain", "Dundas"],
    homeTypes: ["Century homes", "Duplexes", "Bungalows", "Detached"],
  },
];



export const slugify = (name: string) =>
  name.toLowerCase().replace(/\./g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

type R = Area["region"];
const m = (name: string, region: R, intro: string, neighbourhoods: string[], homeTypes: string[], slug = slugify(name)): Area => ({ slug, name, region, intro, neighbourhoods, homeTypes });

/**
 * The rest of the main coverage area (everything listed on the Coverage page that does not have a
 * dedicated entry above). Each gets its own page. Community names are general; the client to review.
 */
const east = (name: string, region: R, communities: string[]): Area =>
  m(name, region, `We provide independent real estate appraisals in ${name}, Ontario, for mortgage financing, estate, separation, tax and other purposes. Every report is prepared in accordance with CUSPAP, using local sales evidence and the details of your property.`, communities, []);

export const moreAreas: Area[] = [
  /* City of Toronto */
  m("York", "Toronto", "The former City of York covers Toronto's west-central neighbourhoods, from Weston and Mount Dennis to Oakwood Village. Older detached and semi-detached homes sit alongside rental apartments and industrial and commercial lands.", ["Weston", "Mount Dennis", "Silverthorn", "Oakwood Village", "Humewood-Cedarvale", "Rockcliffe-Smythe", "Keelesdale"], ["Detached and semi-detached homes", "Bungalows", "Low-rise apartments", "Industrial and commercial property"], "york-toronto"),
  /* Peel */
  m("Caledon", "Peel", "Caledon pairs the growing communities of Bolton and Mayfield West with rural estates, farms and the Caledon Hills. Values depend heavily on lot size, access and land use.", ["Bolton", "Mayfield West", "Caledon East", "Palgrave", "Inglewood", "Alton", "Caledon Village"], ["Estate homes", "Rural residential", "Farms", "Detached homes"]),
  /* Halton */
  m("Halton Hills", "Halton", "Halton Hills combines the town centres of Georgetown and Acton with small villages and rural land along the Niagara Escarpment.", ["Georgetown", "Acton", "Glen Williams", "Norval", "Limehouse", "Stewarttown"], ["Detached homes", "Townhomes", "Rural residential", "Commercial and industrial property"]),
  /* York Region */
  m("East Gwillimbury", "York", "East Gwillimbury is a growing northern York Region municipality of small communities, new subdivisions and rural properties near Newmarket and the Holland River.", ["Holland Landing", "Sharon", "Mount Albert", "Queensville", "Sharon"].filter((x, i, a) => a.indexOf(x) === i), ["New subdivisions", "Rural residential", "Estate homes", "Farms"]),
  m("Georgina", "York", "Georgina stretches along the south shore of Lake Simcoe, with waterfront and cottage-style homes, village centres and rural land.", ["Keswick", "Sutton", "Jackson's Point", "Pefferlaw", "Baldwin", "Willow Beach"], ["Waterfront homes", "Detached homes", "Cottages", "Rural residential"]),
  m("King", "York", "King Township is known for large estate properties, horse farms and rolling countryside, alongside the village centres of King City and Nobleton.", ["King City", "Nobleton", "Schomberg", "Kettleby", "Pottageville"], ["Estate homes", "Hobby and horse farms", "Rural residential", "Village homes"]),
  m("Whitchurch-Stouffville", "York", "Whitchurch-Stouffville includes the town of Stouffville, newer subdivisions and a mix of rural estates, lake properties and farmland.", ["Stouffville", "Ballantrae", "Gormley", "Musselman's Lake", "Lemonville"], ["New subdivisions", "Detached homes", "Estate homes", "Farms"]),
  /* Durham */
  m("Brock", "Durham", "Brock Township, on the shore of Lake Simcoe, is made up of small communities and rural land, with waterfront and agricultural properties.", ["Beaverton", "Cannington", "Sunderland", "Gamebridge", "Lake Simcoe shoreline"], ["Waterfront homes", "Rural residential", "Farms", "Village homes"]),
  m("Clarington", "Durham", "Clarington stretches along Lake Ontario in eastern Durham, from fast-growing Bowmanville and Courtice to Newcastle and the countryside beyond.", ["Bowmanville", "Courtice", "Newcastle", "Orono", "Newtonville", "Darlington"], ["Detached homes", "Townhomes", "Rural residential", "Farms"]),
  m("Scugog", "Durham", "Scugog centres on Port Perry and Lake Scugog, with lakefront homes, village properties and farmland.", ["Port Perry", "Blackstock", "Seagrave", "Caesarea", "Greenbank"], ["Lakefront homes", "Detached homes", "Rural residential", "Farms"]),
  m("Uxbridge", "Durham", "Uxbridge is a town in northern Durham known for its trails and countryside, with a historic downtown, newer subdivisions and rural estates.", ["Uxbridge", "Goodwood", "Sandford", "Zephyr", "Udora"], ["Detached homes", "Estate homes", "Rural residential", "Farms"]),
  /* Hamilton */
  m("Ancaster", "Hamilton", "Ancaster is a well-established western part of Hamilton, with older village homes, larger custom properties and newer subdivisions.", ["Old Ancaster", "Meadowlands", "Ancaster Heights", "Jerseyville"], ["Custom and estate homes", "Detached homes", "Townhomes", "Rural residential"]),
  m("Dundas", "Hamilton", "Dundas sits in a valley below the Niagara Escarpment, with a historic downtown, century homes and newer infill.", ["Downtown Dundas", "Dundas Valley", "Governor's Road"], ["Century homes", "Detached homes", "Townhomes", "Condominiums"]),
  m("Flamborough", "Hamilton", "Flamborough covers the northwest of Hamilton, from the growing community of Waterdown to rural villages, farms and escarpment land.", ["Waterdown", "Carlisle", "Freelton", "Millgrove", "Greensville", "Lynden"], ["Detached homes", "Rural residential", "Farms", "Estate homes"]),
  m("Glanbrook", "Hamilton", "Glanbrook is the southern, largely rural part of Hamilton, including the growing community of Binbrook and the village of Mount Hope.", ["Binbrook", "Mount Hope", "Woodburn", "Hannon"], ["Detached homes", "New subdivisions", "Rural residential", "Farms"]),
  m("Stoney Creek", "Hamilton", "Stoney Creek runs along the lake and the escarpment on Hamilton's east side, with established neighbourhoods, newer subdivisions and wine-country properties.", ["Winona", "Fruitland", "Stoney Creek Mountain", "Battlefield", "Lakeshore"], ["Detached homes", "Townhomes", "Lakeside homes", "Rural residential"]),
  /* Niagara */
  m("Fort Erie", "Niagara", "Fort Erie on the Niagara River and Lake Erie ranges from older Bridgeburg homes to beach communities like Crystal Beach.", ["Ridgeway", "Crystal Beach", "Stevensville", "Bridgeburg"], ["Beach and cottage homes", "Detached homes", "Bungalows", "Rural residential"]),
  m("Grimsby", "Niagara", "Grimsby sits between Lake Ontario and the Niagara Escarpment, with lakeside homes, an historic downtown and newer subdivisions.", ["Grimsby Beach", "Downtown Grimsby", "Grimsby on the Lake", "Escarpment"], ["Lakeside homes", "Detached homes", "Townhomes", "Condominiums"]),
  m("Lincoln", "Niagara", "Lincoln is at the heart of Niagara wine country, with the communities of Beamsville, Vineland and Jordan, vineyards and rural properties.", ["Beamsville", "Vineland", "Jordan", "Campden"], ["Vineyard and farm properties", "Detached homes", "Rural residential", "Village homes"]),
  m("Niagara Falls", "Niagara", "Niagara Falls mixes residential neighbourhoods with a major tourism economy, including commercial and hospitality property.", ["Chippawa", "Stamford", "Drummondville", "Clifton Hill", "Lundy's Lane"], ["Detached homes", "Tourist commercial property", "Multi-residential", "Condominiums"]),
  m("Niagara-on-the-Lake", "Niagara", "Niagara-on-the-Lake is known for its historic Old Town, wineries and heritage homes, along with newer subdivisions and farmland.", ["Old Town", "Virgil", "St. Davids", "Queenston", "Glendale"], ["Heritage homes", "Estate homes", "Vineyard properties", "Detached homes"]),
  m("Pelham", "Niagara", "Pelham, in the centre of Niagara, includes the communities of Fonthill and Fenwick with a mix of village homes, newer subdivisions and rural land.", ["Fonthill", "Fenwick", "Ridgeville", "Effingham"], ["Detached homes", "Bungalows", "Rural residential", "Farms"]),
  m("Port Colborne", "Niagara", "Port Colborne sits on Lake Erie at the Welland Canal, with waterfront and cottage areas, older homes and industrial property.", ["Humberstone", "Sherkston", "Port Colborne lakeshore"], ["Waterfront and cottage homes", "Detached homes", "Bungalows", "Industrial property"]),
  m("St. Catharines", "Niagara", "St. Catharines is Niagara's largest city, with historic neighbourhoods, a university community, lakeside Port Dalhousie and a broad commercial and industrial base.", ["Port Dalhousie", "Merritton", "Grantham", "Glenridge", "Downtown St. Catharines"], ["Detached homes", "Multi-residential", "Condominiums", "Commercial and industrial property"]),
  m("Thorold", "Niagara", "Thorold sits on the Niagara Escarpment along the Welland Canal, with older homes, newer subdivisions and industrial land.", ["Thorold", "Port Robinson", "Allanburg", "Thorold South"], ["Detached homes", "Townhomes", "Industrial property", "Rural residential"]),
  m("Wainfleet", "Niagara", "Wainfleet is a mostly rural township on Lake Erie with farmland, cottages and small communities.", ["Marshville", "Lowbanks", "Morgan's Point", "Wainfleet"], ["Farms", "Cottages", "Rural residential", "Waterfront homes"]),
  m("Welland", "Niagara", "Welland, on the Welland Canal, has older central neighbourhoods, newer subdivisions and a long industrial history.", ["Downtown Welland", "Dain City", "Seaway"], ["Detached homes", "Multi-residential", "Industrial property", "Bungalows"]),
  m("West Lincoln", "Niagara", "West Lincoln is a largely rural municipality centred on Smithville, with farms, orchards and country properties.", ["Smithville", "Wellandport", "Caistorville", "Abingdon"], ["Farms", "Rural residential", "Village homes", "New subdivisions"]),
  /* Simcoe County */
  m("Adjala-Tosorontio", "Simcoe", "Adjala-Tosorontio is a rural township in southern Simcoe County, made up of farms, country estates and small hamlets.", ["Everett", "Loretto", "Colgan", "Lisle", "Hockley"], ["Farms", "Estate homes", "Rural residential", "Hamlet homes"]),
  m("Barrie", "Simcoe", "Barrie is the largest city in Simcoe County, on Kempenfelt Bay, with established neighbourhoods, newer subdivisions and a busy commercial and industrial base.", ["Allandale", "Innis-Shore", "Holly", "Ardagh", "Painswick", "Downtown Barrie"], ["Detached homes", "Townhomes", "Condominiums", "Commercial and industrial property"]),
  m("Bradford West Gwillimbury", "Simcoe", "Bradford West Gwillimbury is a fast-growing community in southern Simcoe County, with new subdivisions and farmland along the Holland Marsh.", ["Bradford", "Bond Head", "Newton Robinson", "Holland Marsh"], ["New subdivisions", "Detached homes", "Farms", "Rural residential"]),
  m("Clearview", "Simcoe", "Clearview, west of Barrie, is made up of villages like Stayner and Creemore along with farms and country properties near the Blue Mountains.", ["Stayner", "Creemore", "Nottawa", "New Lowell", "Duntroon"], ["Village homes", "Farms", "Rural residential", "Recreational properties"]),
  m("Collingwood", "Simcoe", "Collingwood sits on Georgian Bay at the foot of the Blue Mountains, with a historic downtown, waterfront and recreation-driven housing demand.", ["Downtown Collingwood", "The waterfront", "Cranberry"], ["Detached homes", "Townhomes", "Condominiums", "Recreational properties"]),
  m("Essa", "Simcoe", "Essa Township, including the town of Angus near CFB Borden, offers a mix of subdivisions, small communities and farmland.", ["Angus", "Baxter", "Thornton", "Utopia"], ["Detached homes", "Townhomes", "Rural residential", "Farms"]),
  m("Innisfil", "Simcoe", "Innisfil, on Lake Simcoe, includes lakefront and beach communities, the growth area of Alcona and rural land.", ["Alcona", "Innisfil Beach", "Stroud", "Cookstown", "Lefroy"], ["Waterfront homes", "New subdivisions", "Detached homes", "Cottages"]),
  m("Midland", "Simcoe", "Midland is a Georgian Bay town with a historic downtown, harbour and waterfront, and housing for both year-round residents and visitors.", ["Downtown Midland", "Little Lake", "The waterfront"], ["Detached homes", "Waterfront homes", "Condominiums", "Commercial property"]),
  m("New Tecumseth", "Simcoe", "New Tecumseth includes the towns of Alliston, Beeton and Tottenham, with a large industrial base and growing residential areas.", ["Alliston", "Beeton", "Tottenham"], ["Detached homes", "Townhomes", "Industrial property", "Rural residential"]),
  m("Orillia", "Simcoe", "Orillia is a lakeside city between Lake Couchiching and Lake Simcoe, with a historic downtown, waterfront homes and a mix of residential and commercial property.", ["Downtown Orillia", "Lake Couchiching waterfront", "West Ridge"], ["Detached homes", "Waterfront homes", "Condominiums", "Commercial property"]),
  m("Oro-Medonte", "Simcoe", "Oro-Medonte is a township of lakefront, ski-country and rural properties north of Barrie, including the Horseshoe Valley area.", ["Horseshoe Valley", "Hawkestone", "Shanty Bay", "Rugby", "Edgar"], ["Waterfront homes", "Estate homes", "Recreational properties", "Rural residential"]),
  m("Penetanguishene", "Simcoe", "Penetanguishene is a small harbour town on Georgian Bay with older homes, waterfront properties and newer development.", ["Downtown Penetanguishene", "Penetang Bay waterfront"], ["Detached homes", "Waterfront homes", "Townhomes", "Commercial property"]),
  m("Ramara", "Simcoe", "Ramara Township, on Lake Simcoe and Lake Couchiching, is known for waterfront, cottage and rural properties.", ["Brechin", "Atherley", "Udney", "Lagoon City", "Sebright"], ["Waterfront homes", "Cottages", "Rural residential", "Farms"]),
  m("Severn", "Simcoe", "Severn Township, around the Trent-Severn Waterway, has waterfront, cottage and rural properties alongside small communities.", ["Coldwater", "Washago", "Port Severn", "Marchmont"], ["Waterfront homes", "Cottages", "Rural residential", "Recreational properties"]),
  m("Springwater", "Simcoe", "Springwater Township, north-west of Barrie, includes Midhurst, Elmvale and rural estates, farms and recreation land.", ["Midhurst", "Elmvale", "Phelpston", "Hillsdale", "Minesing"], ["Estate homes", "Farms", "Rural residential", "Village homes"]),
  m("Tay", "Simcoe", "Tay Township on Georgian Bay includes Victoria Harbour, Port McNicoll and Waubaushene, with waterfront and cottage-style homes.", ["Victoria Harbour", "Port McNicoll", "Waubaushene", "Waverley"], ["Waterfront homes", "Cottages", "Detached homes", "Rural residential"]),
  m("Tiny", "Simcoe", "Tiny Township has long Georgian Bay shoreline, with beach communities, cottages and year-round homes.", ["Wyevale", "Perkinsfield", "Lafontaine", "Toanche", "Tiny Beaches"], ["Beach and cottage homes", "Waterfront homes", "Rural residential", "Detached homes"]),
  m("Wasaga Beach", "Simcoe", "Wasaga Beach is a Georgian Bay beach town with a mix of year-round homes, cottages, new subdivisions and seasonal property.", ["Beach Area 1", "Allenwood", "River's Edge", "The waterfront"], ["Beach and cottage homes", "New subdivisions", "Detached homes", "Condominiums"]),
  /* Eastern Ontario main coverage */
  east("Ottawa", "Ottawa", ["Downtown Ottawa", "Kanata", "Nepean", "Orleans", "Barrhaven", "Gloucester", "Stittsville", "Rockcliffe Park"]),
  east("Perth", "Lanark", ["Perth", "Lanark Highlands", "Tay Valley"]),
  east("Carleton Place", "Lanark", ["Carleton Place", "Beckwith"]),
  east("Smiths Falls", "Lanark", ["Smiths Falls", "Montague"]),
  east("Mississippi Mills", "Lanark", ["Almonte", "Pakenham", "Clayton"]),
  east("Brockville", "Leeds & Grenville", ["Brockville", "Elizabethtown-Kitley", "Leeds and the Thousand Islands"]),
  east("Gananoque", "Leeds & Grenville", ["Gananoque", "Lansdowne"]),
  east("North Grenville", "Leeds & Grenville", ["Kemptville", "Oxford Mills"]),
  east("Prescott", "Leeds & Grenville", ["Prescott", "Augusta", "Edwardsburgh-Cardinal"]),
  east("Cornwall", "Stormont, Dundas & Glengarry", ["Cornwall", "South Stormont", "Long Sault"]),
  east("South Dundas", "Stormont, Dundas & Glengarry", ["Morrisburg", "Iroquois"]),
  east("North Dundas", "Stormont, Dundas & Glengarry", ["Winchester", "Chesterville"]),
  east("North Glengarry", "Stormont, Dundas & Glengarry", ["Alexandria", "Maxville"]),
  east("Hawkesbury", "Prescott & Russell", ["Hawkesbury", "Hawkesbury East"]),
  east("Clarence-Rockland", "Prescott & Russell", ["Rockland", "Clarence Creek", "Bourget"]),
  east("Russell", "Prescott & Russell", ["Russell", "Embrun", "Marionville"]),
  east("Alfred and Plantagenet", "Prescott & Russell", ["Alfred", "Plantagenet", "Wendover"]),
];

/** Every area with its own page. `areas` (above) is the original GTHA set used in the footer and chips. */
import { areaCopy } from "./areaCopy";

/** Client-approved write-ups (Dec 2026) override the drafts above. */
const withCopy = (a: Area): Area => {
  const c = areaCopy[a.slug];
  return c ? { ...a, intro: c.i, neighbourhoods: c.c.split(" · ").map((x) => x.trim()).filter(Boolean), label: c.label ?? "Communities we serve" } : a;
};
export const allAreas: Area[] = [...areas, ...moreAreas].map(withCopy);
export const getArea = (slug: string) => allAreas.find((a) => a.slug === slug);
