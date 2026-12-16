/**
 * Area-page write-ups and community lists, as supplied by the client (Feedback 15-Dec-2026).
 * `c` is the list of communities, "·"-separated; `label` replaces the default "Communities we serve".
 */
export const areaCopy: Record<string, { i: string; c: string; label?: string }> = {
  /* ---------------- City of Toronto ---------------- */
  toronto: {
    i: "From the downtown core to the streets of the Annex and The Beaches, the market can change from one neighbourhood to the next. We provide independent appraisals across Central Toronto, looking at what comparable properties have sold for and how your property’s location, condition and features support its value.",
    c: "Downtown Toronto · The Annex · Rosedale · Forest Hill · Liberty Village · High Park · The Junction · Roncesvalles · Cabbagetown · Riverdale · Leslieville · The Beaches · Yorkville · Yonge & Eglinton · Little Italy · Queen West",
  },
  "east-york": {
    i: "From Pape Village and Old East York to Leaside and Thorncliffe Park, each neighbourhood has its own mix of properties. We provide independent appraisals across East York and explain how your property’s location, features and comparable sales inform our opinion of value.",
    c: "Leaside · Thorncliffe Park · Broadview North · Pape Village · Old East York · Danforth–East York · Woodbine Heights / Woodbine–Lumsden · Taylor Massey · O’Connor Parkview",
  },
  etobicoke: {
    i: "From the Humber Bay waterfront to The Kingsway and Rexdale, Etobicoke covers a wide range of properties and local markets. We tailor each appraisal to the property and its intended use, drawing on comparable sales and other relevant market evidence to explain how we reached our opinion of value.",
    c: "The Kingsway · Islington Village · Humber Bay Shores · Mimico · New Toronto · Long Branch · Alderwood · Markland Wood · Rexdale · Richview · The Queensway · West Humber–Clairville",
  },
  "north-york": {
    i: "We know North York’s property markets, from Willowdale and Bayview Village to Don Mills and Downsview. We draw on that local knowledge to identify the market evidence most relevant to your property and provide a well-supported independent opinion of value.",
    c: "Willowdale · Bayview Village · Lansing · Don Mills · York Mills · Bedford Park · Newtonbrook · Downsview · Bathurst Manor · Victoria Village · The Bridle Path · Don Valley Village · York University Heights",
  },
  scarborough: {
    i: "From the Bluffs through Agincourt and east to Highland Creek, Scarborough’s neighbourhoods offer a wide range of properties. We look at what’s happening in your part of Scarborough and explain which market evidence best reflects your property and why.",
    c: "Agincourt · Birch Cliff · Cliffcrest (Scarborough Bluffs) · Guildwood · Highland Creek · Malvern · Wexford–Maryvale · Bendale · Woburn · L’Amoreaux · West Hill · West Rouge",
  },
  "york-toronto": {
    i: "From Weston and Mount Dennis to Oakwood Village and Baby Point, we appraise a wide range of properties across the former City of York. We look at how your property is used, what sets it apart and what similar properties have sold for nearby, so you can see what supports our opinion of value.",
    c: "Weston · Mount Dennis · Silverthorn · Oakwood Village · Humewood–Cedarvale · Rockcliffe–Smythe · Keelesdale · Fairbank · Baby Point · Runnymede–Bloor West Village",
  },
  /* ---------------- Durham ---------------- */
  ajax: {
    i: "What’s your Ajax property worth? From Pickering Village to the Lake Ontario waterfront, the answer depends on where your property sits, what sets it apart and how similar properties compare. We provide independent appraisals across Ajax, with a clear explanation of what supports your property’s value.",
    c: "Pickering Village · Riverside · Central Ajax · Westney Heights · Nottingham · Audley · Discovery Bay · Duffins Bay · Pickering Beach",
  },
  brock: {
    i: "From the Lake Simcoe shoreline to Brock’s villages and countryside, location can shape how a property is used and valued. We provide independent appraisals throughout the township, using market evidence that reflects your property and the purpose of your appraisal.",
    c: "Beaverton · Cannington · Sunderland · Gamebridge · Manilla · Sonya · Wilfrid",
  },
  clarington: {
    i: "Clarington’s growing communities, village centres and rural areas each have their own market. We appraise a wide range of properties across the municipality and explain how your property’s location, characteristics and comparable sales inform our opinion of value.",
    c: "Bowmanville · Courtice · Newcastle · Orono · Hampton · Enniskillen · Tyrone · Solina · Kendal · Newtonville · Wilmot Creek",
  },
  oshawa: {
    i: "What shapes your property’s value in Oshawa? The answer looks different downtown, near the waterfront and in the city’s north end. We provide independent appraisals across Oshawa for a wide range of property types and purposes, drawing on evidence relevant to your property and its local market.",
    c: "Downtown Oshawa · O’Neill · McLaughlin · Centennial · Eastdale · Pinecrest · Taunton · Samac · Windfields · Kedron · Vanier · Lakeview",
    label: "Neighbourhoods we serve",
  },
  pickering: {
    i: "Pickering’s market changes as you move from Frenchman’s Bay through its urban neighbourhoods and into the rural north. Wherever your property is, we tailor the appraisal to its location, characteristics and intended use, and explain the evidence behind our opinion of value.",
    c: "Bay Ridges (Frenchman’s Bay) · West Shore · Rosebank · Amberlea · Liverpool · Town Centre · Brock Industrial · Duffin Heights · Seaton · Whitevale · Greenwood · Claremont",
  },
  scugog: {
    i: "A property near Lake Scugog and one just a few minutes inland can have different features that matter to the market. We provide independent appraisals across Scugog, from Port Perry to the surrounding waterfront and rural communities, with a clear explanation of how we reached our opinion of value.",
    c: "Port Perry · Prince Albert · Blackstock · Caesarea · Nestleton · Greenbank · Seagrave · Utica · Manchester · Scugog Point",
  },
  uxbridge: {
    i: "From the town centre to Uxbridge’s villages and countryside, we appraise a wide range of properties for a variety of purposes. We look at what makes your property distinct, how it compares with others in the market and which factors carry the most weight in its valuation.",
    c: "Uxbridge · Goodwood · Sandford · Zephyr · Leaskdale · Udora",
  },
  whitby: {
    i: "From Port Whitby and the downtown core to Brooklin and the rural north, we provide independent appraisals across Whitby. Whatever the property type or reason for the appraisal, we’ll confirm what the report needs to address and explain what supports our opinion of value.",
    c: "Downtown Whitby · Port Whitby · Brooklin · Williamsburg · Pringle Creek · Blue Grass Meadows · Lynde Creek · Rolling Acres · Taunton North · Whitby Industrial · Ashburn · Myrtle",
  },
  /* ---------------- Peel ---------------- */
  brampton: {
    i: "What’s your Brampton property worth? The answer can look different in Downtown Brampton, Bramalea or Bram West. We appraise a wide range of properties across the city and look at how your property’s location, features and comparable sales come together to support its value.",
    c: "Downtown Brampton · Bramalea · Heart Lake · Springdale · Mount Pleasant · Fletcher’s Meadow · Credit Valley · Bram West · Bram East · Castlemore · Snelgrove · Churchville",
  },
  caledon: {
    i: "From Bolton and Caledon East to the villages and countryside, the market can change within a short drive. We appraise properties throughout Caledon and consider how location, access and the characteristics of the land and property influence what buyers are willing to pay.",
    c: "Bolton · Caledon East · Caledon Village · Southfields · Palgrave · Alton · Inglewood · Cheltenham · Belfountain · Terra Cotta · Mono Mills · Sandhill",
  },
  mississauga: {
    i: "From Port Credit and the lakefront to City Centre, Streetsville and Malton, Mississauga has several distinct property markets. We know where to look for the market evidence that fits your property, and we explain how it informs our independent opinion of value.",
    c: "City Centre (Square One) · Port Credit · Lakeview · Mineola · Clarkson · Lorne Park · Cooksville · Applewood · Erin Mills · Churchill Meadows · Streetsville · Meadowvale · Meadowvale Village · East Credit · Hurontario · Malton",
  },
  /* ---------------- York ---------------- */
  aurora: {
    i: "From Aurora Village to the Bayview corridor, each part of town has its own mix of properties. We appraise properties throughout Aurora and explain how your property’s location, features and comparable sales inform its value.",
    c: "Aurora Village · Aurora Heights · Aurora Highlands · Aurora Grove · Aurora Estates · Bayview Wellington · Bayview Northeast · Hills of St. Andrew",
  },
  "east-gwillimbury": {
    i: "From Holland Landing and Sharon to Mount Albert and the surrounding countryside, East Gwillimbury has a wide range of properties. We look at what makes your property distinct and use market evidence that reflects its location and use.",
    c: "Holland Landing · Sharon · Queensville · Mount Albert · River Drive Park · Harvest Hills · Brown Hill · Holt",
  },
  georgina: {
    i: "The features that shape property value can change as you move from the Lake Simcoe shoreline to Georgina’s villages and inland areas. We appraise properties throughout Georgina and explain which local factors matter for yours.",
    c: "Keswick · Sutton · Jackson’s Point · Pefferlaw · Willow Beach · Virginia · Baldwin · Udora",
  },
  king: {
    i: "From King City, Nobleton and Schomberg to the smaller hamlets and countryside, properties across King Township have different markets. We consider what matters for your property, including its setting, access and the features that set it apart.",
    c: "King City · Nobleton · Schomberg · Kettleby · Pottageville · Laskay · Snowball · Lloydtown",
  },
  markham: {
    i: "From Unionville and Thornhill to Cornell and Markham’s business districts, we appraise a wide range of properties across the city. We know how to find the market evidence that fits your property and explain how it supports our opinion of value.",
    c: "Unionville · Markham Village · Thornhill · Cornell · Milliken Mills · Berczy Village · Wismer Commons · Greensborough · Box Grove · Cathedraltown · Angus Glen",
  },
  newmarket: {
    i: "From the Main Street area to Woodland Hill and Stonehaven, we appraise properties throughout Newmarket. We look at how your property fits within its part of town and which features carry the most weight in the local market.",
    c: "Central Newmarket · Woodland Hill · Glenway Estates · Stonehaven–Wyndham · Summerhill Estates · Armitage · Bristol–London · Huron Heights–Leslie Valley · Gorham–College Manor",
  },
  "richmond-hill": {
    i: "Richmond Hill’s property markets stretch from Langstaff and Beaver Creek to Mill Pond, Oak Ridges and Lake Wilcox. We draw on our knowledge of these areas to identify the evidence that best reflects your property and give you a clear explanation of its value.",
    c: "Mill Pond · Oak Ridges · Lake Wilcox · Bayview Hill · Jefferson · Langstaff · Crosby · North Richvale · South Richvale · Rouge Woods · Beaver Creek Business Park",
  },
  vaughan: {
    i: "From Woodbridge, Maple and Kleinburg to Concord and the Vaughan Metropolitan Centre, we appraise properties across Vaughan. We take a close look at your property’s location, features and use to determine which market evidence is most relevant.",
    c: "Woodbridge · Maple · Kleinburg · Concord · Thornhill · Vellore Village · Patterson · Sonoma Heights · Vaughan Metropolitan Centre",
  },
  "whitchurch-stouffville": {
    i: "From Stouffville’s town centre to Ballantrae, Musselman Lake and the surrounding hamlets, local context matters. We appraise properties throughout Whitchurch-Stouffville and explain how the setting, property features and comparable sales support our opinion of value.",
    c: "Stouffville · Ballantrae · Musselman Lake · Vandorf · Preston Lake · Gormley · Bloomington · Lemonville · Cedar Valley",
  },
  /* ---------------- Halton ---------------- */
  burlington: {
    i: "What shapes your property’s value in Burlington? The market can look different near the downtown waterfront, in Aldershot or in neighbourhoods farther north. We appraise a wide range of properties across the city and explain how your property’s location, features and comparable sales inform its value.",
    c: "Downtown Burlington · Aldershot · Roseland · Shoreacres · Longmoor · Brant Hills · Tyandaga · Headon Forest · Millcroft · The Orchard · Alton Village",
  },
  "halton-hills": {
    i: "From Georgetown and Acton to the smaller communities along the Credit River and the surrounding countryside, local context matters in Halton Hills. We look at what sets your property apart and use market evidence that reflects its setting, characteristics and use.",
    c: "Georgetown · Acton · Glen Williams · Norval · Limehouse · Stewarttown · Terra Cotta · Rural Halton Hills",
  },
  milton: {
    i: "From Old Milton and the town’s newer neighbourhoods to Campbellville and the rural west, Milton’s property market changes as you move through town. We appraise properties throughout Milton and explain which comparisons best reflect your property and why.",
    c: "Old Milton · Dorset Park · Timberlea · Bronte Meadows · Dempsey · Clarke · Beaty · Scott · Willmott · Ford · Campbellville · Brookville · Moffat",
  },
  oakville: {
    i: "Oakville’s property markets stretch from Old Oakville and Bronte Harbour to Glen Abbey, Joshua Creek and the communities north of Dundas. We draw on our knowledge of these areas to identify the market evidence that fits your property and give you an independent opinion of value with a clear explanation behind it.",
    c: "Old Oakville · Kerr Village · Bronte · Glen Abbey · West Oak Trails · River Oaks · Joshua Creek · Clearview · Iroquois Ridge · Palermo West · Uptown Core · North Oakville",
  },
  /* ---------------- Hamilton ---------------- */
  ancaster: {
    i: "Ancaster spans the historic village, the Meadowlands and rural communities such as Jerseyville and Alberton. We appraise a wide range of properties across the area, drawing on local market evidence that reflects your property’s location, features and use.",
    c: "Ancaster Village · Meadowlands · Ancaster Heights · Oakhill · Nakoma · Parkview Heights · Jerseyville · Alberton",
  },
  dundas: {
    i: "What shapes a property’s value in Dundas? The answer can look different downtown, near Cootes Paradise or in neighbourhoods farther up the valley. We look closely at where your property fits in the local market and explain how the best available comparisons support our opinion of value.",
    c: "Downtown Dundas · Cootes Paradise · University Gardens · Pleasant Valley · Highland Park · Governors · Pleasant View",
  },
  flamborough: {
    i: "From Waterdown to Carlisle, Rockton and the countryside between them, Flamborough covers a wide range of property types. We consider the details that matter for your property, whether that’s its location in town or the acreage, access and improvements that come with a rural setting.",
    c: "Waterdown · Carlisle · Freelton · Millgrove · Flamborough Centre · Greensville · Rockton · Westover · Sheffield · Lynden · Copetown",
  },
  glanbrook: {
    i: "Binbrook and Mount Hope each have their own market, and the surrounding countryside brings another set of considerations. We appraise properties across Glanbrook and explain how the land, location and use of your property contribute to its value.",
    c: "Binbrook · Mount Hope · Hannon · Woodburn · Rural Glanbrook",
  },
  hamilton: {
    i: "From downtown and the harbourfront to the east end and Hamilton Mountain, the local market can change within a few blocks. We draw on our knowledge of Hamilton’s neighbourhoods to find the market evidence that best fits your property and explain how we reached our opinion of value.",
    c: "Downtown Hamilton · North End · Westdale · Kirkendall · Durand · Beasley · Stinson · Crown Point · Rosedale · Hamilton Mountain",
  },
  "stoney-creek": {
    i: "A property near the lakeshore, in Old Town or on Stoney Creek Mountain can draw on a different set of comparable sales. We appraise properties throughout Stoney Creek, looking at how your property’s setting, features and use shape its value in the local market.",
    c: "Old Stoney Creek · Battlefield · Stoney Creek Lakeshore · Fruitland · Winona · Stoney Creek Mountain · Heritage Green",
  },
  /* ---------------- Niagara ---------------- */
  "fort-erie": {
    i: "A property near Lake Erie can have a different market from one along the Niagara River or farther inland. From Crystal Beach and Ridgeway to Bridgeburg and Stevensville, we look at how your property’s setting, features and use shape its value.",
    c: "Bridgeburg · Crescent Park · Crystal Beach · Bay Beach · Ridgeway · Point Abino · Stevensville · Black Creek · Douglastown",
  },
  grimsby: {
    i: "Grimsby stretches from the Lake Ontario waterfront to the Niagara Escarpment, with a distinct market in each part of town. We appraise properties across Grimsby and explain how your property compares with others in its part of the market.",
    c: "Downtown Grimsby · Grimsby Beach · Grimsby on the Lake · Casablanca · Nelles Boulevard area",
  },
  lincoln: {
    i: "From Beamsville and Vineland to Jordan and the countryside in between, Lincoln has a wide mix of properties. We consider what makes your property distinct, including how the land is used and what comparable properties have sold for nearby.",
    c: "Beamsville · Vineland · Vineland Station · Jordan · Jordan Station · Campden · Tintern · Rockway",
  },
  "niagara-falls": {
    i: "What supports your property’s value in Niagara Falls? The answer can look different downtown, near the Fallsview district or in Chippawa. We appraise a wide range of properties across the city and draw on market evidence that reflects your property’s location, features and use.",
    c: "Downtown Niagara Falls · Stamford · Chippawa · Drummondville · Fallsview · Lundy’s Lane · Forestview",
  },
  "niagara-on-the-lake": {
    i: "Old Town, the villages and the countryside around them each have their own property market. We appraise properties throughout Niagara-on-the-Lake, looking at how your property’s setting and characteristics compare with the most relevant sales.",
    c: "Old Town · Virgil · St. Davids · Queenston · Glendale · Rural Niagara-on-the-Lake",
  },
  pelham: {
    i: "From the centre of Fonthill to Fenwick and Pelham’s smaller rural communities, the features that matter to buyers vary by location. We consider what sets your property apart and explain how those details and the local market evidence inform our opinion of value.",
    c: "Fonthill · Fenwick · Ridgeville · Effingham · North Pelham",
  },
  "port-colborne": {
    i: "From the canal and downtown core to Humberstone and the communities along Lake Erie, Port Colborne has a varied property market. We appraise properties across the city, considering how the location, access, condition and use of your property contribute to its value.",
    c: "Downtown Port Colborne · Humberstone · Bethel · Gasline · Sherkston",
  },
  "st-catharines": {
    i: "From downtown and Glenridge to Port Dalhousie and Merritton, St. Catharines has several distinct property markets. We know how to look for comparable properties that fit your part of the city and explain what those comparisons tell us about your property’s value.",
    c: "Downtown St. Catharines · Port Dalhousie · Merritton · Glenridge · Western Hill · Grantham · Secord Woods · Queenston",
  },
  thorold: {
    i: "A property in central Thorold can have a different set of comparables from one in Port Robinson or Rolling Meadows. We appraise properties throughout Thorold and take the time to explain why the evidence we use is relevant to your property.",
    c: "Downtown Thorold · Thorold South · Allanburg · Port Robinson · Beaverdams · Rolling Meadows",
  },
  wainfleet: {
    i: "From the Lake Erie shoreline to Wainfleet Village and the surrounding farmland, a property’s setting can make a meaningful difference to its value. We look at the features relevant to your property, such as acreage, access and shoreline, and explain how the local market accounts for them.",
    c: "Wainfleet Village · Long Beach · Morgan’s Point · Winger · Chambers Corners · Rural Wainfleet",
  },
  welland: {
    i: "Welland’s property market spans the downtown canal corridor, established neighbourhoods and communities such as Dain City and Cooks Mills. We appraise properties across the city, using comparable sales and other market evidence that reflect the details of your property.",
    c: "Downtown Welland · North Welland · Chippawa Park area · Dain City · Cooks Mills",
  },
  "west-lincoln": {
    i: "A property in Smithville can have a different market from one in a nearby hamlet or out in the countryside. We appraise properties across West Lincoln, taking into account what matters for the individual property, including its location, land, access and improvements.",
    c: "Smithville · Grassie · St. Anns · Wellandport · Caistor Centre · Caistorville · Bismark · Fulton · Silverdale",
  },
  /* ---------------- Simcoe ---------------- */
  "adjala-tosorontio": {
    i: "A property in Everett or Loretto can have a different market from one on acreage near Hockley. We appraise properties throughout Adjala-Tosorontio, looking at how the location, access and characteristics of the land and property shape its value.",
    c: "Colgan · Everett · Glencairn · Hockley · Lisle · Loretto · Rosemont",
  },
  barrie: {
    i: "What shapes your property’s value in Barrie? The answer can look different near the downtown waterfront, in Allandale or in the city’s south end. We appraise a wide range of properties across Barrie and explain which local market evidence best reflects yours.",
    c: "Downtown Barrie · Allandale · East End · Ardagh · Holly · Painswick · Letitia Heights · Little Lake",
  },
  "bradford-west-gwillimbury": {
    i: "Bradford’s established neighbourhoods, Bond Head and the surrounding agricultural areas each have their own market. We appraise properties throughout Bradford West Gwillimbury and consider how your property’s location, features and use affect the comparisons we rely on.",
    c: "Bradford · Bond Head · Newton Robinson · Coulson’s Hill · Deerhurst · Dunkerron · Pinkerton",
  },
  clearview: {
    i: "From Stayner and Creemore to the villages and countryside near the escarpment, Clearview has a wide range of properties. We look at what makes your property distinct and use market evidence that reflects its setting, characteristics and use.",
    c: "Stayner · Creemore · New Lowell · Nottawa · Duntroon · Singhampton",
  },
  collingwood: {
    i: "A property near Collingwood’s harbour can have a different market from one in the west end or farther inland. We provide independent appraisals across town and explain how your property’s location and features compare with the most relevant sales.",
    c: "Downtown Collingwood · The Shipyards · Blue Shores · Georgian Meadows · Mair Mills",
  },
  essa: {
    i: "Essa’s property market spans Angus, smaller communities such as Thornton and Baxter, and the farmland between them. We appraise properties throughout the township and explain which local comparisons are most relevant to your property and why.",
    c: "Angus · Thornton · Baxter · Utopia · Ivy · Rural Essa",
  },
  innisfil: {
    i: "From Alcona and the Lake Simcoe shoreline to Cookstown and the rural interior, the market changes as you move through Innisfil. We appraise a wide range of properties and explain how the setting, access and property features inform our opinion of value.",
    c: "Alcona · Cookstown · Stroud · Lefroy · Belle Ewart · Gilford · Churchill · Sandy Cove · Fennell’s Corners · Big Bay Point",
  },
  midland: {
    i: "From the downtown core to the Midland Bay shoreline, location plays an important role in how properties are valued. We appraise properties across Midland, using relevant local sales and other market evidence to show how your property compares.",
    c: "Downtown Midland · Midland Bay Waterfront · Midland Point area · Sunnyside area · Tiffin by the Bay",
  },
  "new-tecumseth": {
    i: "Alliston, Beeton and Tottenham each have a distinct property market, and the surrounding countryside brings its own considerations. We appraise properties throughout New Tecumseth and explain how your property’s location, characteristics and use shape our opinion of value.",
    c: "Alliston · Beeton · Tottenham · Rural New Tecumseth",
  },
  orillia: {
    i: "What does your property’s location mean for its value in Orillia? The answer can vary from the downtown core and waterfront to West Ridge. We look at where your property fits in the local market and explain the evidence that supports its value.",
    c: "Downtown Orillia · Lake Couchiching Waterfront · West Ridge",
  },
  "oro-medonte": {
    i: "From Shanty Bay and Hawkestone along Lake Simcoe to Horseshoe Valley and the township’s rural communities, Oro-Medonte has several distinct property markets. We draw on local market evidence that reflects your property’s setting, access and features.",
    c: "Shanty Bay · Oro Station · Hawkestone · Edgar · Craighurst · Horseshoe Valley · Sugarbush · Warminster · Moonstone",
  },
  penetanguishene: {
    i: "A property near the town dock, along the harbour or farther inland can call for different comparisons. We appraise properties throughout Penetanguishene and explain how your property’s location, characteristics and use contribute to its value.",
    c: "Downtown Penetanguishene · Town Dock and Waterfront · Champlain Road area · Surrounding areas within town",
    label: "Areas we serve",
  },
  ramara: {
    i: "From Lagoon City and Brechin to Atherley and the countryside beyond the lakeshore, Ramara has a wide mix of properties. We consider the features that matter for yours, including how the land is used and, where relevant, shoreline and water access.",
    c: "Brechin · Lagoon City · Atherley · Uptergrove · Bayshore Village · Longford Mills",
  },
  severn: {
    i: "The market around Coldwater can look different from Washago, the Bass Lake area or properties near Port Severn. We appraise properties throughout the township and explain how access, setting and the features of your property affect the comparisons we use.",
    c: "Coldwater · Washago · Marchmont · Bass Lake area · Cumberland Beach · Port Severn (Severn side)",
  },
  springwater: {
    i: "From Midhurst and Elmvale to Snow Valley and the countryside around Minesing, Springwater offers a range of property settings. We look at how your property fits its local market, using sales and other evidence that reflect its location, characteristics and use.",
    c: "Anten Mills · Centre Vespra · Elmvale · Hillsdale · Midhurst · Minesing · Phelpston · Snow Valley",
  },
  tay: {
    i: "From the Georgian Bay communities of Victoria Harbour, Port McNicoll and Waubaushene to Waverley and the rural interior, Tay’s property market varies by setting. We provide independent appraisals across the township and explain which market evidence is most relevant to your property.",
    c: "Victoria Harbour · Port McNicoll · Waubaushene · Waverley · Rural Tay",
  },
  tiny: {
    i: "A property near Balm Beach or Thunder Beach can have a different market from one inland near Perkinsfield or Wyevale. We appraise properties across Tiny and explain how the setting, access and features of your property factor into its value.",
    c: "Lafontaine · Perkinsfield · Wyevale · Balm Beach · Thunder Beach · Woodland Beach",
  },
  "wasaga-beach": {
    i: "How much does the setting matter in Wasaga Beach? Proximity to Georgian Bay, a location along the Nottawasaga River or a quieter inland setting can each influence which sales offer the best comparison. We appraise properties throughout town and explain how those differences inform our opinion of value.",
    c: "Beach Areas 1–6 · Allenwood Beach · New Wasaga Beach · Marlwood · Nottawasaga River area",
  },
};
