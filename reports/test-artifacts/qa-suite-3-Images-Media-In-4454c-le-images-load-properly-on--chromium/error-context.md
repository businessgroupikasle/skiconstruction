# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: qa-suite.spec.ts >> 3. Images, Media & Internal Links Verification >> All visible images load properly on /
- Location: tests\qa-suite.spec.ts:139:5

# Error details

```
Test timeout of 45000ms exceeded.
```

```
Error: page.evaluate: Test timeout of 45000ms exceeded.
```

# Page snapshot

```yaml
- generic [active] [ref=e1]:
  - link "Skip to content" [ref=e2] [cursor=pointer]:
    - /url: "#main-content"
  - banner [ref=e3]:
    - generic [ref=e4]:
      - link "SKI Construction, go to home page" [ref=e5] [cursor=pointer]:
        - /url: /
        - img "SKI Construction - Build With Quality" [ref=e7]
      - navigation "Primary" [ref=e8]:
        - link "Home" [ref=e9] [cursor=pointer]:
          - /url: /
        - link "About" [ref=e10] [cursor=pointer]:
          - /url: /about
        - link "Services" [ref=e12] [cursor=pointer]:
          - /url: /services
        - link "Projects" [ref=e16] [cursor=pointer]:
          - /url: /projects
        - link "Gallery" [ref=e17] [cursor=pointer]:
          - /url: /gallery
        - link "Contact" [ref=e18] [cursor=pointer]:
          - /url: /contact
      - link "+91 8526 224354" [ref=e20] [cursor=pointer]:
        - /url: tel:+918526224354
  - main [ref=e24]:
    - region "We don't just build structures. We build your future." [ref=e25]:
      - generic [ref=e26]:
        - generic [ref=e32]:
          - generic [ref=e33]: Registered LBS Engineer
          - generic [ref=e36]: Er. D. Satheeshkumar, DCE., BE.
          - generic [ref=e37]: Kinathukadavu & Coimbatore
        - generic [ref=e38]:
          - generic:
            - generic: SKI Construction
            - heading "We don't just build structures. We build your future." [level=1]:
              - generic: We don't just
              - generic: build structures.
              - generic: We build your future.
            - generic [aria-hidden]:
              - generic: BUILD WITH QUALITY
            - generic:
              - link "Explore Our Services":
                - /url: /services
              - link "Get a Free Quote":
                - /url: /contact
    - region "A Trusted Construction Partner in Coimbatore" [ref=e39]:
      - generic [aria-hidden]:
        - generic:
          - generic: 00m
          - generic: "10"
          - generic: "20"
          - generic: "30"
          - generic: "40"
          - generic: "50"
          - generic: "60"
          - generic: "70"
          - generic: "80"
          - generic: "90"
          - generic: "100"
          - generic: "110"
          - generic: "120"
          - generic: "130"
          - generic: "140"
          - generic: "150"
          - generic: "160"
          - generic: "170"
          - generic: "180"
          - generic: "190"
          - generic: "200"
          - generic: "210"
          - generic: "220"
          - generic: "230"
          - generic: "240"
          - generic: "250"
          - generic: "260"
          - generic: "270"
          - generic: "280"
          - generic: "290"
          - generic: "300"
          - generic: "310"
          - generic: "320"
          - generic: "330"
          - generic: "340"
          - generic: "350"
          - generic: "360"
          - generic: "370"
          - generic: "380"
          - generic: "390"
          - generic: "400"
          - generic: "410"
          - generic: "420"
          - generic: "430"
          - generic: "440"
          - generic: "450"
          - generic: "460"
          - generic: "470"
        - generic: SCALE 1:100 • DRAFTING GAUGE
      - generic [ref=e40]:
        - img "Architectural design and modern building construction by SKI Construction" [ref=e43]
        - generic [ref=e44]:
          - generic [ref=e45]:
            - generic [ref=e46]: About SKI Construction
            - heading "A Trusted Construction Partner in Coimbatore" [level=2] [ref=e47]
            - generic [ref=e48]:
              - text: SKI Construction is a Coimbatore-based construction and consulting company led by
              - strong [ref=e49]: Er. D. Satheeshkumar, DCE., BE.
              - text: ", Registered LBS. We combine engineering expertise, modern design and quality construction to deliver lasting spaces for residential and commercial needs across Kinathukadavu, Coimbatore, and Pollachi."
          - list [ref=e50]:
            - listitem [ref=e51]:
              - generic [ref=e55]: Quality Construction
            - listitem [ref=e56]:
              - generic [ref=e59]: Expert Guidance
            - listitem [ref=e60]:
              - generic [ref=e66]: End-to-End Support
          - link "Know More About Us" [ref=e68] [cursor=pointer]:
            - /url: /about
        - article [ref=e72]:
          - img "Er. D. Satheeshkumar, DCE., BE. - SKI Construction" [ref=e74]
          - generic [ref=e81]:
            - generic [ref=e82]:
              - text: Er. D. Satheeshkumar
              - generic [ref=e83]: · DCE, BE
            - generic [ref=e84]: Registered LBS Engineer
    - region "Complete Construction & Real Estate Solutions" [ref=e85]:
      - img "SKI Construction Services Architectural Background" [ref=e87]
      - generic [ref=e88]:
        - generic [ref=e89]:
          - generic [ref=e90]:
            - generic [ref=e91]: OUR SERVICES
            - heading "Complete Construction & Real Estate Solutions" [level=2] [ref=e92]: Complete Construction& Real Estate Solutions
            - paragraph [ref=e93]: From plan approval to project completion and property solutions, we offer a complete range of construction services under one roof.
          - link "View All Services" [ref=e95] [cursor=pointer]:
            - /url: /services
        - list "Services list" [ref=e98]:
          - listitem [ref=e99]:
            - article [ref=e101]:
              - link "01 Service Construction Turnkey residential and commercial building construction with supervised engineering quality, structural code compliance, and transparent stage-wise schedules. Explore Building construction site with reinforced concrete framework in Coimbatore" [ref=e102] [cursor=pointer]:
                - /url: /services/building-construction
                - generic [ref=e103]:
                  - generic [ref=e104]:
                    - generic [ref=e105]:
                      - generic [ref=e106]: "01"
                      - generic [ref=e107]: Service
                    - heading "Construction" [level=3] [ref=e108]
                    - paragraph [ref=e109]: Turnkey residential and commercial building construction with supervised engineering quality, structural code compliance, and transparent stage-wise schedules.
                  - generic [ref=e110]: Explore
                - img "Building construction site with reinforced concrete framework in Coimbatore" [ref=e115]
          - listitem [ref=e116]:
            - article [ref=e118]:
              - link "02 Service Consulting Independent civil engineering guidance on architectural plans, contractor scopes, material quality audits, and structural safety. Explore Civil engineering consultant reviewing architectural blueprints on site" [ref=e119] [cursor=pointer]:
                - /url: /services/construction-consulting
                - generic [ref=e120]:
                  - generic [ref=e121]:
                    - generic [ref=e122]:
                      - generic [ref=e123]: "02"
                      - generic [ref=e124]: Service
                    - heading "Consulting" [level=3] [ref=e125]
                    - paragraph [ref=e126]: Independent civil engineering guidance on architectural plans, contractor scopes, material quality audits, and structural safety.
                  - generic [ref=e127]: Explore
                - img "Civil engineering consultant reviewing architectural blueprints on site" [ref=e132]
          - listitem [ref=e133]:
            - article [ref=e135]:
              - link "03 Service LBS – Plan Approval Statutory building plan preparation and municipal submission led directly by a Registered LBS Engineer in full compliance with TNCDBR bylaws. Explore Registered LBS engineer preparing building plan approval drawings" [ref=e136] [cursor=pointer]:
                - /url: /services/lbs-plan-approval
                - generic [ref=e137]:
                  - generic [ref=e138]:
                    - generic [ref=e139]:
                      - generic [ref=e140]: "03"
                      - generic [ref=e141]: Service
                    - heading "LBS – Plan Approval" [level=3] [ref=e142]
                    - paragraph [ref=e143]: Statutory building plan preparation and municipal submission led directly by a Registered LBS Engineer in full compliance with TNCDBR bylaws.
                  - generic [ref=e144]: Explore
                - img "Registered LBS engineer preparing building plan approval drawings" [ref=e149]
          - listitem [ref=e150]:
            - article [ref=e152]:
              - link "04 Service Vastu Plan Scientifically oriented residential house plans harmonizing traditional Vastu principles with natural daylight, ventilation, and modern functional living. Explore Vastu compliant residential house floor plan layout with natural lighting" [ref=e153] [cursor=pointer]:
                - /url: /services/vastu-plan
                - generic [ref=e154]:
                  - generic [ref=e155]:
                    - generic [ref=e156]:
                      - generic [ref=e157]: "04"
                      - generic [ref=e158]: Service
                    - heading "Vastu Plan" [level=3] [ref=e159]
                    - paragraph [ref=e160]: Scientifically oriented residential house plans harmonizing traditional Vastu principles with natural daylight, ventilation, and modern functional living.
                  - generic [ref=e161]: Explore
                - img "Vastu compliant residential house floor plan layout with natural lighting" [ref=e166]
          - listitem [ref=e167]:
            - article [ref=e169]:
              - link "05 Service 3D Elevation High-definition photorealistic 3D exterior visualization, contemporary facade concepts, lighting simulations, and material selection before site work. Explore Photorealistic 3D elevation design for modern luxury villa in Coimbatore" [ref=e170] [cursor=pointer]:
                - /url: /services/3d-elevation-design
                - generic [ref=e171]:
                  - generic [ref=e172]:
                    - generic [ref=e173]:
                      - generic [ref=e174]: "05"
                      - generic [ref=e175]: Service
                    - heading "3D Elevation" [level=3] [ref=e176]
                    - paragraph [ref=e177]: High-definition photorealistic 3D exterior visualization, contemporary facade concepts, lighting simulations, and material selection before site work.
                  - generic [ref=e178]: Explore
                - img "Photorealistic 3D elevation design for modern luxury villa in Coimbatore" [ref=e183]
          - listitem [ref=e184]:
            - article [ref=e186]:
              - link "06 Service Bank Loan Estimate Bank-compliant itemized civil engineering estimates and stage-wise Bill of Quantities (BOQ) prepared for fast housing loan approvals. Explore Civil engineer preparing bank loan estimate and stage wise BOQ documents" [ref=e187] [cursor=pointer]:
                - /url: /services/bank-loan-estimate
                - generic [ref=e188]:
                  - generic [ref=e189]:
                    - generic [ref=e190]:
                      - generic [ref=e191]: "06"
                      - generic [ref=e192]: Service
                    - heading "Bank Loan Estimate" [level=3] [ref=e193]
                    - paragraph [ref=e194]: Bank-compliant itemized civil engineering estimates and stage-wise Bill of Quantities (BOQ) prepared for fast housing loan approvals.
                  - generic [ref=e195]: Explore
                - img "Civil engineer preparing bank loan estimate and stage wise BOQ documents" [ref=e200]
          - listitem [ref=e201]:
            - article [ref=e203]:
              - link "07 Service DTCP / LPA Technical layout planning, open space reservations, documentation coordination, and procedural guidance for DTCP and LPA approvals. Explore DTCP and LPA layout approval master plan and technical survey documentation" [ref=e204] [cursor=pointer]:
                - /url: /services/dtcp-lpa-approval
                - generic [ref=e205]:
                  - generic [ref=e206]:
                    - generic [ref=e207]:
                      - generic [ref=e208]: "07"
                      - generic [ref=e209]: Service
                    - heading "DTCP / LPA" [level=3] [ref=e210]
                    - paragraph [ref=e211]: Technical layout planning, open space reservations, documentation coordination, and procedural guidance for DTCP and LPA approvals.
                  - generic [ref=e212]: Explore
                - img "DTCP and LPA layout approval master plan and technical survey documentation" [ref=e217]
          - listitem [ref=e218]:
            - article [ref=e220]:
              - link "08 Service Real Estate Trusted local property guidance for buying and selling residential plots, villas, and commercial lands across Kinathukadavu and Coimbatore. Explore Residential property plot and modern villa real estate in Kinathukadavu" [ref=e221] [cursor=pointer]:
                - /url: /services/real-estate
                - generic [ref=e222]:
                  - generic [ref=e223]:
                    - generic [ref=e224]:
                      - generic [ref=e225]: "08"
                      - generic [ref=e226]: Service
                    - heading "Real Estate" [level=3] [ref=e227]
                    - paragraph [ref=e228]: Trusted local property guidance for buying and selling residential plots, villas, and commercial lands across Kinathukadavu and Coimbatore.
                  - generic [ref=e229]: Explore
                - img "Residential property plot and modern villa real estate in Kinathukadavu" [ref=e234]
    - region "YOUR JOURNEY TO A NEW HOME STARTS HERE" [ref=e235]:
      - generic [ref=e236]:
        - generic [ref=e237]:
          - generic [ref=e238]: How We Work • 5-Step Process
          - heading "YOUR JOURNEY TO A NEW HOME STARTS HERE" [level=2] [ref=e242]:
            - text: YOUR JOURNEY TO A
            - generic [ref=e243]: NEW HOME STARTS HERE
          - paragraph [ref=e244]: From initial site inspection to final key handover, experience a transparent, engineer-led process with zero hidden costs.
        - generic [ref=e245]:
          - generic [ref=e246] [cursor=pointer]:
            - img "Talk to us" [ref=e247]
            - generic [ref=e249]:
              - generic [ref=e250]: "01"
              - generic [ref=e251]: Talk to us
          - generic [ref=e258] [cursor=pointer]:
            - img "Design in 3D" [ref=e259]
            - generic [ref=e261]:
              - generic [ref=e262]: "02"
              - generic [ref=e263]: Design in 3D
          - generic [ref=e270] [cursor=pointer]:
            - img "Clear quotation" [ref=e271]
            - generic [ref=e273]:
              - generic [ref=e274]:
                - generic [ref=e275]:
                  - generic [ref=e276]: "03"
                  - generic [ref=e277]: Phase 03 • Transparency
                - generic [ref=e278]: Pre-construction
              - generic [ref=e282]:
                - heading "Clear quotation" [level=3] [ref=e283]
                - paragraph [ref=e284]: Itemised BOQ with Zero Hidden Costs
                - paragraph [ref=e285]: Every single material, brand specification, statutory fee, and stage-wise payment milestone is itemised clearly with zero hidden surprises or sudden price escalations.
                - generic [ref=e286]:
                  - generic [ref=e287]: Item-by-item material specifications
                  - generic [ref=e292]: Stage-wise payment roadmap
                  - generic [ref=e297]: Zero cost escalation guarantee
          - generic [ref=e302] [cursor=pointer]:
            - img "Build & follow live" [ref=e303]
            - generic [ref=e305]:
              - generic [ref=e306]: "04"
              - generic [ref=e307]: Build & follow live
          - generic [ref=e315] [cursor=pointer]:
            - img "Handover" [ref=e316]
            - generic [ref=e318]:
              - generic [ref=e319]: "05"
              - generic [ref=e320]: Handover
    - region "BUILDING HOMES WITH CARE, CLARITY AND CRAFT" [ref=e327]:
      - generic [ref=e328]:
        - generic [ref=e330]:
          - generic [ref=e331]:
            - link "View 3D Wireframe & Floor Planning" [ref=e333] [cursor=pointer]:
              - /url: /gallery
              - img "3D Wireframe & Floor Planning" [ref=e334]
              - generic [ref=e335]:
                - generic [ref=e336]: Design Phase
                - paragraph [ref=e337]: 3D Wireframe & Floor Planning
            - link "View Warm Contemporary Villa" [ref=e339] [cursor=pointer]:
              - /url: /gallery
              - img "Warm Contemporary Villa" [ref=e340]
              - generic [ref=e341]:
                - generic [ref=e342]: Residential
                - paragraph [ref=e343]: Warm Contemporary Villa
            - link "View Luxury Modern Residence" [ref=e345] [cursor=pointer]:
              - /url: /gallery
              - img "Luxury Modern Residence" [ref=e346]
              - generic [ref=e347]:
                - generic [ref=e348]: Turnkey Villa
                - paragraph [ref=e349]: Luxury Modern Residence
            - link "View Timber & Glass Villa" [ref=e351] [cursor=pointer]:
              - /url: /gallery
              - img "Timber & Glass Villa" [ref=e352]
              - generic [ref=e353]:
                - generic [ref=e354]: Residential
                - paragraph [ref=e355]: Timber & Glass Villa
            - link "View Flagship Luxury Estate" [ref=e357] [cursor=pointer]:
              - /url: /gallery
              - img "Flagship Luxury Estate" [ref=e358]
              - generic [ref=e359]:
                - generic [ref=e360]: Turnkey Architecture
                - paragraph [ref=e361]: Flagship Luxury Estate
            - link "View Modern Minimalist Home" [ref=e363] [cursor=pointer]:
              - /url: /gallery
              - img "Modern Minimalist Home" [ref=e364]
              - generic [ref=e365]:
                - generic [ref=e366]: Residential
                - paragraph [ref=e367]: Modern Minimalist Home
            - link "View Coastal Terrace Residence" [ref=e369] [cursor=pointer]:
              - /url: /gallery
              - img "Coastal Terrace Residence" [ref=e370]
              - generic [ref=e371]:
                - generic [ref=e372]: Villa Design
                - paragraph [ref=e373]: Coastal Terrace Residence
            - link "View Hillside Stone Villa" [ref=e375] [cursor=pointer]:
              - /url: /gallery
              - img "Hillside Stone Villa" [ref=e376]
              - generic [ref=e377]:
                - generic [ref=e378]: Turnkey Villa
                - paragraph [ref=e379]: Hillside Stone Villa
            - link "View 3D Elevation & Lighting" [ref=e381] [cursor=pointer]:
              - /url: /gallery
              - img "3D Elevation & Lighting" [ref=e382]
              - generic [ref=e383]:
                - generic [ref=e384]: Elevation Design
                - paragraph [ref=e385]: 3D Elevation & Lighting
          - generic [ref=e386]:
            - generic [ref=e387]: About SKI Construction
            - heading "BUILDING HOMES WITH CARE, CLARITY AND CRAFT" [level=2] [ref=e388]:
              - text: BUILDING HOMES WITH
              - generic [ref=e389]: CARE, CLARITY AND CRAFT
            - paragraph [ref=e390]: SKI Construction is a design-and-build team from Kinathukadavu, Coimbatore. We listen first, design in 3D, quote every item clearly and build with updates you can see.
            - link "What we do" [ref=e391] [cursor=pointer]:
              - /url: /services
        - generic [ref=e397]:
          - generic [ref=e398]:
            - heading "One team" [level=3] [ref=e399]
            - paragraph [ref=e400]: Plan, 3D, structure and interiors under one roof
          - generic [ref=e401]:
            - heading "Coimbatore-ready" [level=3] [ref=e402]
            - paragraph [ref=e403]: Designed for our rain, sun and local plot sizes
          - generic [ref=e404]:
            - heading "Open pricing" [level=3] [ref=e405]
            - paragraph [ref=e406]: Itemised quotes and stage-wise payments
          - generic [ref=e407]:
            - heading "Always informed" [level=3] [ref=e408]
            - paragraph [ref=e409]: Photos and progress directly from Er. Satheeshkumar
    - region "Company statistics" [ref=e410]:
      - generic [ref=e412]:
        - generic [ref=e417]:
          - generic [ref=e418]: "16"
          - generic [ref=e420]: Years of Experience
        - generic [ref=e427]:
          - generic [ref=e428]:
            - generic [ref=e429]: "100"
            - generic [ref=e430]: +
          - generic [ref=e431]: Projects Completed
        - generic [ref=e439]:
          - generic [ref=e440]:
            - generic [ref=e441]: "500"
            - generic [ref=e442]: +
          - generic [ref=e443]: Happy Clients
        - generic [ref=e449]:
          - generic [ref=e450]: Coimbatore
          - generic [ref=e452]: Our Base
    - region "Architectural Project Gallery (Photos & Videos)" [ref=e453]:
      - generic [ref=e454]:
        - paragraph [ref=e455]: Project Gallery & Walkthroughs
        - heading "Curious What Else We've Built?" [level=2] [ref=e456]
        - paragraph [ref=e457]: Explore our interactive showcase of on-site construction videos, 3D elevation walkthroughs, and completed luxury villa photographs.
        - generic [ref=e458]:
          - button "All Perspectives (12)" [ref=e459] [cursor=pointer]
          - button "Project Videos (6)" [ref=e460] [cursor=pointer]
          - button "Photo Gallery (6)" [ref=e463] [cursor=pointer]
        - link "See Full Gallery & Videos" [ref=e467] [cursor=pointer]:
          - /url: /gallery
      - region "Architectural projects carousel" [ref=e472]:
        - button "Previous gallery item" [ref=e473] [cursor=pointer]
        - button "Next gallery item" [ref=e476] [cursor=pointer]
        - generic:
          - generic:
            - generic [ref=e479] [cursor=pointer]:
              - img "Aishwarya Galaxy 152 & 153 - Site Structural Progress" [ref=e480]
              - generic:
                - generic: Residential Villa
                - button "Expand video in popup" [ref=e482]
              - button "Play video in layout" [ref=e488]
              - generic:
                - generic: CLICK TO PLAY
                - heading "Aishwarya Galaxy 152 & 153 - Site Structural Progress" [level=3]
            - generic [ref=e491] [cursor=pointer]:
              - img "AJ Avenue Krishnan Site - Column & Beam Reinforcement" [ref=e492]
              - generic:
                - generic: Residential Villa
                - generic [ref=e493]: Photo
              - generic:
                - generic: VIEW PHOTO
                - heading "AJ Avenue Krishnan Site - Column & Beam Reinforcement" [level=3]
            - generic [ref=e499] [cursor=pointer]:
              - img "Ganesh & Tharani SK Garden - Slab Casting & Shuttering" [ref=e500]
              - generic:
                - generic: Residential Villa
                - button "Expand video in popup" [ref=e502]
              - button "Play video in layout" [ref=e508]
              - generic:
                - generic: CLICK TO PLAY
                - heading "Ganesh & Tharani SK Garden - Slab Casting & Shuttering" [level=3]
            - generic [ref=e511] [cursor=pointer]:
              - img "Sivaperumal Aishwarya Galaxy - Exterior Masonry & Plastering" [ref=e512]
              - generic:
                - generic: Turnkey Home
                - generic [ref=e513]: Photo
              - generic:
                - generic: VIEW PHOTO
                - heading "Sivaperumal Aishwarya Galaxy - Exterior Masonry & Plastering" [level=3]
            - generic [ref=e519] [cursor=pointer]:
              - img "Ramaraj Thamarai Site - Plinth Beam & Foundation Concrete" [ref=e520]
              - generic:
                - generic: Site Construction
                - button "Expand video in popup" [ref=e522]
              - button "Play video in layout" [ref=e528]
              - generic:
                - generic: CLICK TO PLAY
                - heading "Ramaraj Thamarai Site - Plinth Beam & Foundation Concrete" [level=3]
            - generic [ref=e531] [cursor=pointer]:
              - img "RS Road Site Kinathukadavu - Modern Residential Structure" [ref=e532]
              - generic:
                - generic: Kinathukadavu Site
                - generic [ref=e533]: Photo
              - generic:
                - generic: VIEW PHOTO
                - heading "RS Road Site Kinathukadavu - Modern Residential Structure" [level=3]
            - generic [ref=e539] [cursor=pointer]:
              - img "Senthor Garden 49 - First Floor Slab Concrete Pour" [ref=e540]
              - generic:
                - generic: Ongoing Project
                - button "Expand video in popup" [ref=e542]
              - button "Play video in layout" [ref=e548]
              - generic:
                - generic: CLICK TO PLAY
                - heading "Senthor Garden 49 - First Floor Slab Concrete Pour" [level=3]
            - generic [ref=e551] [cursor=pointer]:
              - img "Sadhasivam Site Muthugoundanur - Structural Handover" [ref=e552]
              - generic:
                - generic: Turnkey Project
                - generic [ref=e553]: Photo
              - generic:
                - generic: VIEW PHOTO
                - heading "Sadhasivam Site Muthugoundanur - Structural Handover" [level=3]
            - generic [ref=e559] [cursor=pointer]:
              - img "Kangayam Site - Heavy Structural RCC Work & Inspection" [ref=e560]
              - generic:
                - generic: Structural Construction
                - button "Expand video in popup" [ref=e562]
              - button "Play video in layout" [ref=e568]
              - generic:
                - generic: CLICK TO PLAY
                - heading "Kangayam Site - Heavy Structural RCC Work & Inspection" [level=3]
            - generic [ref=e571] [cursor=pointer]:
              - img "Site No 27 Senthor KKD - Footing & Basement Work" [ref=e572]
              - generic:
                - generic: Individual Villa
                - generic [ref=e573]: Photo
              - generic:
                - generic: VIEW PHOTO
                - heading "Site No 27 Senthor KKD - Footing & Basement Work" [level=3]
            - generic [ref=e579] [cursor=pointer]:
              - img "Sivaperumal Aishwarya Galaxy - On-Site Walkthrough & Finishing" [ref=e580]
              - generic:
                - generic: Turnkey Villa
                - button "Expand video in popup" [ref=e582]
              - button "Play video in layout" [ref=e588]
              - generic:
                - generic: CLICK TO PLAY
                - heading "Sivaperumal Aishwarya Galaxy - On-Site Walkthrough & Finishing" [level=3]
            - generic [ref=e591] [cursor=pointer]:
              - img "Ponmalai Temple Work - Stone & Structural Craftsmanship" [ref=e592]
              - generic:
                - generic: Temple & Heritage
                - generic [ref=e593]: Photo
              - generic:
                - generic: VIEW PHOTO
                - heading "Ponmalai Temple Work - Stone & Structural Craftsmanship" [level=3]
      - generic [ref=e600]:
        - generic [ref=e601]:
          - generic [ref=e605]: "01"
          - heading "Consultation" [level=3] [ref=e610]
        - generic [ref=e611]:
          - generic [ref=e615]: "02"
          - heading "Design & 3D" [level=3] [ref=e625]
        - generic [ref=e626]:
          - generic [ref=e630]: "03"
          - heading "Approvals & Quotation" [level=3] [ref=e637]
        - generic [ref=e638]:
          - generic [ref=e642]: "04"
          - heading "Construction" [level=3] [ref=e648]
        - generic [ref=e649]:
          - generic [ref=e650]: "05"
          - heading "Handover" [level=3] [ref=e656]
    - region "The SKI Construction Advantage" [ref=e657]:
      - generic [ref=e658]:
        - generic [ref=e659]:
          - paragraph [ref=e660]: Why choose us
          - heading "The SKI Construction Advantage" [level=2] [ref=e661]
          - paragraph [ref=e662]: Engineering expertise, municipal compliance, and transparent financial estimates for every homeowner.
        - list [ref=e663]:
          - listitem [ref=e664]:
            - article [ref=e666]:
              - generic [ref=e674]:
                - heading "Engineering Expertise" [level=3] [ref=e675]
                - paragraph [ref=e676]: Led by a registered LBS engineer with DCE and BE qualifications.
          - listitem [ref=e678]:
            - article [ref=e680]:
              - generic [ref=e685]:
                - heading "Quality Assurance" [level=3] [ref=e686]
                - paragraph [ref=e687]: Plans, materials and workmanship checked at each stage of the build.
          - listitem [ref=e689]:
            - article [ref=e691]:
              - generic [ref=e696]:
                - heading "Transparent Process" [level=3] [ref=e697]
                - paragraph [ref=e698]: Clear estimates, milestones and documentation shared with you.
          - listitem [ref=e700]:
            - article [ref=e702]:
              - generic [ref=e707]:
                - heading "Timely Delivery" [level=3] [ref=e708]
                - paragraph [ref=e709]: Schedules agreed up front and tracked against actual progress.
    - region "Client testimonials" [ref=e711]:
      - generic [ref=e713]:
        - generic [ref=e714]:
          - generic [ref=e715]: 5.0 Rating from Coimbatore Homeowners
          - generic [ref=e728]:
            - generic [ref=e729]: Client Testimonials
            - heading "Real Stories from Happy Homeowners" [level=2] [ref=e734]
          - paragraph [ref=e735]: Hear what clients in Kinathukadavu, Coimbatore and Pollachi say about our architectural planning, DTCP / LPA approvals, and turnkey building construction.
          - list [ref=e736]:
            - listitem [ref=e737]:
              - generic [ref=e741]: 100% On-Time Handover with Quality Checklist
            - listitem [ref=e742]:
              - generic [ref=e746]: Direct Site Supervision by Registered LBS Engineer
            - listitem [ref=e747]:
              - generic [ref=e751]: Zero Hidden Costs — Stage-wise Payment Schedule
          - link "Start Your Construction Plan" [ref=e753] [cursor=pointer]:
            - /url: /contact
        - generic [ref=e758]:
          - figure "Client Testimonials" [ref=e759]:
            - generic [ref=e760]: 5.0 / 5.0
            - blockquote [ref=e776]: “Er. Satheeshkumar guided us right from DTCP approval and 3D elevation to the final key handover. There were zero hidden costs and the structural quality of materials was exceptional.”
            - generic [ref=e777]:
              - generic [ref=e778]:
                - generic [aria-hidden] [ref=e779]: RK
                - generic [ref=e780]:
                  - generic [ref=e781]: R. Karthik & Revathi
                  - generic [ref=e782]: Kinathukadavu, Coimbatore
              - generic [ref=e783]:
                - button "Previous testimonial" [ref=e784] [cursor=pointer]
                - button "Next testimonial" [ref=e787] [cursor=pointer]
          - group "Choose testimonial" [ref=e790]:
            - button "Show review 1" [ref=e791] [cursor=pointer]
            - button "Show review 2" [ref=e793] [cursor=pointer]
            - button "Show review 3" [ref=e795] [cursor=pointer]
            - button "Show review 4" [ref=e797] [cursor=pointer]
    - region "Got Questions About Building or Approvals?" [ref=e799]:
      - generic [ref=e801]:
        - generic [ref=e802]:
          - generic [ref=e803]: Frequently Asked Questions
          - heading "Got Questions About Building or Approvals?" [level=2] [ref=e808]
          - paragraph [ref=e809]: Find clear, honest answers about our construction process, Registered LBS plan approvals, Vastu plans, and engineering consulting services in Kinathukadavu and Coimbatore.
        - generic [ref=e810]:
          - generic [ref=e811]:
            - button "What services does SKI Construction provide in Kinathukadavu and Coimbatore?" [expanded] [ref=e812]
            - paragraph [ref=e817]: "SKI Construction provides 8 verified core services under one roof: turnkey residential and commercial Building Construction, independent Civil Engineering Consulting, statutory Registered LBS Plan Approval, scientific Vastu House Planning, photorealistic 3D Elevation Design, bank-compliant Bank Loan Estimates, DTCP / LPA layout and building approval assistance, and local Real Estate property guidance across Kinathukadavu, Coimbatore, and Pollachi."
          - button "Who leads and supervises construction projects at SKI Construction?" [ref=e819]
          - button "How does the LBS building plan approval process work in Coimbatore?" [ref=e825]
          - button "Are your bank loan estimates accepted by nationalized and private banks?" [ref=e831]
          - button "What is the benefit of getting a 3D elevation design before construction?" [ref=e837]
          - button "Does SKI Construction assist with DTCP and LPA layout approvals?" [ref=e843]
    - region "Ready to Build Your Dream Project?" [ref=e848]:
      - generic [ref=e850]:
        - generic [ref=e851]:
          - heading "Ready to Build Your Dream Project?" [level=2] [ref=e852]
          - paragraph [ref=e853]: Get expert consultation, plan approval and a tailor-made construction solution.
        - generic [ref=e854]:
          - link "Call +91 8526 224354" [ref=e855] [cursor=pointer]:
            - /url: tel:+918526224354
            - text: +91 8526 224354
          - link "Get a Free Quote" [ref=e858] [cursor=pointer]:
            - /url: /contact
  - contentinfo [ref=e861]:
    - generic [ref=e864]:
      - generic [ref=e865]:
        - link "SKI Construction, go to home page" [ref=e868] [cursor=pointer]:
          - /url: /
          - img "SKI Construction - Build With Quality" [ref=e870]
        - paragraph [ref=e871]: Delivering turnkey residential & commercial construction, realistic 3D elevation designs, and statutory LBS/DTCP plan approvals across Coimbatore, Kinathukadavu, and surrounding areas.
        - generic [ref=e872]:
          - link "WhatsApp SKI Construction" [ref=e873] [cursor=pointer]:
            - /url: https://wa.me/918526224354?text=Hello%20Er.%20D.%20Satheeshkumar%2C%20I%20would%20like%20to%20consult%20about%20construction%20and%20elevation%20services%20for%20my%20site%20in%20Coimbatore.
          - link "Email skiconstruction.cbe@gmail.com" [ref=e876] [cursor=pointer]:
            - /url: mailto:skiconstruction.cbe@gmail.com
          - link "Instagram" [ref=e880] [cursor=pointer]:
            - /url: https://www.instagram.com/skiconstruction
          - link "Facebook" [ref=e884] [cursor=pointer]:
            - /url: https://www.facebook.com/SkiconstructionCbe
      - generic [ref=e887]:
        - heading "Our Services" [level=4] [ref=e890]
        - list [ref=e891]:
          - listitem [ref=e892]:
            - link "Construction" [ref=e893] [cursor=pointer]:
              - /url: /services/building-construction
          - listitem [ref=e895]:
            - link "Consulting" [ref=e896] [cursor=pointer]:
              - /url: /services/construction-consulting
          - listitem [ref=e898]:
            - link "LBS – Plan Approval" [ref=e899] [cursor=pointer]:
              - /url: /services/lbs-plan-approval
          - listitem [ref=e901]:
            - link "Vastu Plan" [ref=e902] [cursor=pointer]:
              - /url: /services/vastu-plan
          - listitem [ref=e904]:
            - link "3D Elevation" [ref=e905] [cursor=pointer]:
              - /url: /services/3d-elevation-design
          - listitem [ref=e907]:
            - link "Bank Loan Estimate" [ref=e908] [cursor=pointer]:
              - /url: /services/bank-loan-estimate
          - listitem [ref=e910]:
            - link "DTCP / LPA" [ref=e911] [cursor=pointer]:
              - /url: /services/dtcp-lpa-approval
          - listitem [ref=e913]:
            - link "Real Estate" [ref=e914] [cursor=pointer]:
              - /url: /services/real-estate
      - generic [ref=e916]:
        - heading "Navigation" [level=4] [ref=e919]
        - list [ref=e920]:
          - listitem [ref=e921]:
            - link "Home" [ref=e922] [cursor=pointer]:
              - /url: /
          - listitem [ref=e924]:
            - link "About" [ref=e925] [cursor=pointer]:
              - /url: /about
          - listitem [ref=e927]:
            - link "Services" [ref=e928] [cursor=pointer]:
              - /url: /services
          - listitem [ref=e930]:
            - link "Projects" [ref=e931] [cursor=pointer]:
              - /url: /projects
          - listitem [ref=e933]:
            - link "Gallery" [ref=e934] [cursor=pointer]:
              - /url: /gallery
          - listitem [ref=e936]:
            - link "Contact" [ref=e937] [cursor=pointer]:
              - /url: /contact
      - generic [ref=e939]:
        - heading "Visit & Contact" [level=4] [ref=e942]
        - generic [ref=e943]:
          - generic [ref=e949]:
            - generic [ref=e950]: SKI Construction Office
            - text: Near MLA Office, Krishnasamypuram,Kinathukadavu, Coimbatore – 642109, Tamil Nadu, India
          - link "Open in Google Maps" [ref=e951] [cursor=pointer]:
            - /url: https://www.google.com/maps/dir/?api=1&destination=SKI%20Construction%2C%20Near%20MLA%20Office%2C%20Krishnasamypuram%2C%20Kinathukadavu%2C%20Coimbatore%20642109
        - generic [ref=e957]:
          - generic [ref=e962]:
            - link "+91 8526 224354" [ref=e963] [cursor=pointer]:
              - /url: tel:+918526224354
            - 'link "Office: +91 9384 224354" [ref=e964] [cursor=pointer]':
              - /url: tel:+919384224354
          - generic [ref=e970]:
            - link "skiconstruction.cbe@gmail.com" [ref=e971] [cursor=pointer]:
              - /url: mailto:skiconstruction.cbe@gmail.com
            - 'link "Office: skiconstruction.cbe.office@gmail.com" [ref=e972] [cursor=pointer]':
              - /url: mailto:skiconstruction.cbe.office@gmail.com
        - generic [ref=e973]: "GSTIN: 33ECHPS1610H1ZT"
    - generic [ref=e980]:
      - generic [ref=e981]:
        - paragraph [ref=e982]: © 2026 SKI Construction. All rights reserved.
        - generic [ref=e983]: "|"
        - paragraph [ref=e984]:
          - text: Crafted and Maintained by
          - link "Ikaslé Technologies" [ref=e985] [cursor=pointer]:
            - /url: https://www.ikasletechnologies.com/
      - generic [ref=e986]:
        - link "Privacy Policy" [ref=e987] [cursor=pointer]:
          - /url: /privacy-policy
        - generic [aria-hidden] [ref=e988]: ·
        - link "Terms & Conditions" [ref=e989] [cursor=pointer]:
          - /url: /terms-and-conditions
        - generic [aria-hidden] [ref=e990]: ·
        - link "Sitemap" [ref=e991] [cursor=pointer]:
          - /url: /sitemap
      - button "Scroll back to top" [ref=e992] [cursor=pointer]:
        - generic [ref=e993]: Back to top
  - alert [ref=e996]
```

# Test source

```ts
  43  |       failedRequests.push({ url: res.url(), status: res.status() });
  44  |     }
  45  |   });
  46  |   page.on("requestfailed", (req) => {
  47  |     // Ignore aborted media/range requests during navigation
  48  |     if (req.failure()?.errorText !== "net::ERR_ABORTED") {
  49  |       failedRequests.push({ url: req.url(), status: req.failure()?.errorText || "FAILED" });
  50  |     }
  51  |   });
  52  | 
  53  |   return { consoleErrors, pageErrors, failedRequests };
  54  | }
  55  | 
  56  | test.describe("1. HTTP Status, Routing, Console & Network Integrity", () => {
  57  |   for (const route of CORE_ROUTES) {
  58  |     test(`Route ${route} loads cleanly with 200 and zero console/network errors`, async ({ page }) => {
  59  |       const { consoleErrors, pageErrors, failedRequests } = attachRuntimeListeners(page);
  60  |       const response = await page.goto(route, { waitUntil: "domcontentloaded" });
  61  |       expect(response?.status(), `${route} should return 200`).toBe(200);
  62  |       await page.waitForLoadState("networkidle").catch(() => {});
  63  | 
  64  |       expect(pageErrors, `Uncaught page errors on ${route}`).toEqual([]);
  65  |       expect(consoleErrors, `Console errors on ${route}`).toEqual([]);
  66  |       expect(failedRequests, `Failed HTTP requests on ${route}`).toEqual([]);
  67  |     });
  68  |   }
  69  | 
  70  |   for (const slug of SERVICE_SLUGS) {
  71  |     test(`Service detail /services/${slug} loads cleanly`, async ({ page }) => {
  72  |       const { consoleErrors, pageErrors, failedRequests } = attachRuntimeListeners(page);
  73  |       const response = await page.goto(`/services/${slug}`, { waitUntil: "domcontentloaded" });
  74  |       expect(response?.status()).toBe(200);
  75  |       await page.waitForLoadState("networkidle").catch(() => {});
  76  | 
  77  |       expect(pageErrors).toEqual([]);
  78  |       expect(consoleErrors).toEqual([]);
  79  |       expect(failedRequests).toEqual([]);
  80  |     });
  81  |   }
  82  | 
  83  |   test("Legacy redirects, robots.txt, sitemap.xml, and 404 handling work", async ({ request }) => {
  84  |     const robots = await request.get("/robots.txt");
  85  |     expect(robots.status()).toBe(200);
  86  |     expect(await robots.text()).toContain("User-Agent");
  87  | 
  88  |     const sitemap = await request.get("/sitemap.xml");
  89  |     expect(sitemap.status()).toBe(200);
  90  |     expect(await sitemap.text()).toContain("<urlset");
  91  | 
  92  |     const legacy = await request.get("/about-us", { maxRedirects: 0 });
  93  |     expect([301, 308]).toContain(legacy.status());
  94  | 
  95  |     const notFound = await request.get("/non-existent-page-qa-check");
  96  |     expect(notFound.status()).toBe(404);
  97  |   });
  98  | });
  99  | 
  100 | test.describe("2. Security Headers & Sensitive Information Audit", () => {
  101 |   test("Check HTTPS, headers (using response.headers()), and no sensitive info leaks", async ({
  102 |     request,
  103 |     baseURL,
  104 |   }) => {
  105 |     const res = await request.get("/");
  106 |     expect(res.status()).toBe(200);
  107 |     const headers = res.headers();
  108 | 
  109 |     if (baseURL?.startsWith("https://")) {
  110 |       expect(headers["strict-transport-security"]).toBeTruthy();
  111 |     }
  112 |     expect(headers["x-powered-by"]).toBeUndefined();
  113 | 
  114 |     // Log security header findings as test annotations for the QA report
  115 |     const missingSecurityHeaders: string[] = [];
  116 |     for (const h of [
  117 |       "content-security-policy",
  118 |       "x-frame-options",
  119 |       "x-content-type-options",
  120 |       "referrer-policy",
  121 |       "permissions-policy",
  122 |     ]) {
  123 |       if (!headers[h]) missingSecurityHeaders.push(h);
  124 |     }
  125 |     test.info().annotations.push({
  126 |       type: "security-headers-missing",
  127 |       description: missingSecurityHeaders.join(", ") || "none",
  128 |     });
  129 | 
  130 |     const html = await res.text();
  131 |     expect(html).not.toMatch(/sk_live_|AIzaSy|BEGIN RSA PRIVATE KEY|NEXT_PRIVATE_/);
  132 |     // Ensure all security headers are present
  133 |     expect(missingSecurityHeaders, `Missing security headers: ${missingSecurityHeaders.join(", ")}`).toEqual([]);
  134 |   });
  135 | });
  136 | 
  137 | test.describe("3. Images, Media & Internal Links Verification", () => {
  138 |   for (const route of ["/", "/about", "/services", "/projects", "/gallery", "/contact"]) {
  139 |     test(`All visible images load properly on ${route}`, async ({ page }) => {
  140 |       await page.goto(route, { waitUntil: "domcontentloaded" });
  141 |       await page.waitForLoadState("networkidle").catch(() => {});
  142 | 
> 143 |       const brokenImages = await page.evaluate(async () => {
      |                                       ^ Error: page.evaluate: Test timeout of 45000ms exceeded.
  144 |         const imgs = Array.from(document.querySelectorAll("img"));
  145 |         const broken: { src: string; alt: string }[] = [];
  146 |         for (const img of imgs) {
  147 |           img.scrollIntoView({ behavior: "instant", block: "center" });
  148 |           if (!img.complete) {
  149 |             await new Promise<void>((resolve) => {
  150 |               const timer = setTimeout(resolve, 6000);
  151 |               img.addEventListener("load", () => { clearTimeout(timer); resolve(); }, { once: true });
  152 |               img.addEventListener("error", () => { clearTimeout(timer); resolve(); }, { once: true });
  153 |             });
  154 |           }
  155 |           if (img.naturalWidth === 0) {
  156 |             broken.push({ src: img.getAttribute("src") || "", alt: img.alt || "" });
  157 |           }
  158 |         }
  159 |         return broken;
  160 |       });
  161 | 
  162 |       expect(brokenImages, `Broken images on ${route}`).toEqual([]);
  163 |     });
  164 |   }
  165 | });
  166 | 
  167 | test.describe("4. Forms & Validation Testing", () => {
  168 |   test("Contact form validates required fields, rejects invalid name/phone/email, and submits cleanly", async ({
  169 |     page,
  170 |   }) => {
  171 |     await page.goto("/contact?service=3D%20Elevation", { waitUntil: "domcontentloaded" });
  172 | 
  173 |     // Check preselected service from query param
  174 |     const topicSelect = page.locator("#form-service");
  175 |     await expect(topicSelect).toHaveValue("3D Elevation");
  176 | 
  177 |     // 1. Submit empty form -> should show validation errors
  178 |     await page.getByRole("button", { name: /Send Message/i }).click();
  179 |     await expect(page.getByText(/Please enter your name/i)).toBeVisible();
  180 |     await expect(page.getByText(/Enter a valid 10-digit mobile number/i)).toBeVisible();
  181 |     await expect(page.getByText(/Please describe your requirement/i)).toBeVisible();
  182 | 
  183 |     // 2. Invalid phone & email
  184 |     await page.fill("#form-name", "Arun Kumar");
  185 |     await page.fill("#form-phone", "12345");
  186 |     await page.fill("#form-email", "not-an-email");
  187 |     await page.fill("#form-message", "Need 3D elevation for my new 2BHK home in Coimbatore.");
  188 |     await page.getByRole("button", { name: /Send Message/i }).click();
  189 | 
  190 |     await expect(page.getByText(/Enter a valid 10-digit mobile number/i)).toBeVisible();
  191 |     await expect(page.getByText(/Enter a valid email address/i)).toBeVisible();
  192 | 
  193 |     // 3. Valid WhatsApp submission
  194 |     await page.fill("#form-phone", "+91 98765 43210");
  195 |     await page.fill("#form-email", "arun@example.com");
  196 |     await page.evaluate(() => {
  197 |       (window as unknown as { __openedUrl?: string }).__openedUrl = undefined;
  198 |       window.open = ((url?: string | URL) => {
  199 |         (window as unknown as { __openedUrl?: string }).__openedUrl = String(url);
  200 |         return null;
  201 |       }) as typeof window.open;
  202 |     });
  203 |     await page.getByRole("button", { name: /Send Message/i }).click();
  204 | 
  205 |     await expect(page.getByText(/WhatsApp has opened/i)).toBeVisible();
  206 |     const openedUrl = await page.evaluate(() => (window as unknown as { __openedUrl?: string }).__openedUrl);
  207 |     expect(openedUrl).toContain("https://wa.me/");
  208 |     expect(openedUrl).toContain("Arun%20Kumar");
  209 |   });
  210 | 
  211 |   test("Service detail page interactive sidebar and FAQ accordion work", async ({ page }) => {
  212 |     await page.goto("/services/building-construction", { waitUntil: "domcontentloaded" });
  213 |     await expect(page.getByRole("heading", { level: 1 })).toContainText(/Construction/i);
  214 |     const firstFaqBtn = page.locator("section[aria-label*='FAQ' i] button, button[aria-expanded]").first();
  215 |     if (await firstFaqBtn.isVisible()) {
  216 |       const before = await firstFaqBtn.getAttribute("aria-expanded");
  217 |       await firstFaqBtn.click();
  218 |       const after = await firstFaqBtn.getAttribute("aria-expanded");
  219 |       expect(after).not.toBe(before);
  220 |     }
  221 |   });
  222 | });
  223 | 
  224 | test.describe("5. Interactive Features & Navigation", () => {
  225 |   test("Projects page Ongoing/Completed toggle works", async ({ page }) => {
  226 |     await page.goto("/projects", { waitUntil: "networkidle" });
  227 |     const ongoingBtn = page.getByRole("button", { name: /Ongoing Projects/i });
  228 |     const completedBtn = page.getByRole("button", { name: /Completed Projects/i });
  229 | 
  230 |     await expect(ongoingBtn).toBeVisible();
  231 |     await expect(completedBtn).toBeVisible();
  232 |     await completedBtn.click();
  233 |     await expect(completedBtn).toHaveAttribute("aria-pressed", "true");
  234 |   });
  235 | 
  236 |   test("Gallery page view switch and filters work", async ({ page }) => {
  237 |     await page.goto("/gallery", { waitUntil: "domcontentloaded" });
  238 |     const videosBtn = page.getByRole("button", { name: /Videos/i }).first();
  239 |     if (await videosBtn.isVisible()) {
  240 |       await videosBtn.click();
  241 |     }
  242 |     const photosBtn = page.getByRole("button", { name: /Photos|Images/i }).first();
  243 |     if (await photosBtn.isVisible()) {
```