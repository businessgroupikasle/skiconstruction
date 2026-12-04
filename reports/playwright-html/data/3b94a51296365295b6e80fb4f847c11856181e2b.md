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
            - paragraph: 3D elevation design, DTCP/LBS approvals and turnkey construction across Coimbatore and Kinathukadavu.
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
        - img "Architectural design and modern building construction by SKI Construction" [ref=e42]
        - generic [ref=e43]:
          - generic [ref=e44]:
            - generic [ref=e45]: About SKI Construction
            - heading "A Trusted Construction Partner in Coimbatore" [level=2] [ref=e46]
            - generic [ref=e47]:
              - text: SKI Construction is a Coimbatore-based construction and consulting company led by
              - strong [ref=e48]: Er. D. Satheeshkumar, DCE., BE.
              - text: ", Registered LBS. We combine engineering expertise, modern design and quality construction to deliver lasting spaces for residential and commercial needs across Kinathukadavu, Coimbatore, and Pollachi."
          - list [ref=e49]:
            - listitem [ref=e50]:
              - generic [ref=e54]: Quality Construction
            - listitem [ref=e55]:
              - generic [ref=e58]: Expert Guidance
            - listitem [ref=e59]:
              - generic [ref=e65]: End-to-End Support
          - link "Know More About Us" [ref=e67] [cursor=pointer]:
            - /url: /about
        - article [ref=e70]:
          - img "Er. D. Satheeshkumar, DCE., BE. - SKI Construction" [ref=e72]
          - generic [ref=e79]:
            - generic [ref=e80]:
              - text: Er. D. Satheeshkumar
              - generic [ref=e81]: · DCE, BE
            - generic [ref=e82]: Registered LBS Engineer
    - region "Complete Construction & Real Estate Solutions" [ref=e83]:
      - img "SKI Construction Services Architectural Background" [ref=e85]
      - generic [ref=e86]:
        - generic [ref=e87]:
          - generic [ref=e88]:
            - generic [ref=e89]: OUR SERVICES
            - heading "Complete Construction & Real Estate Solutions" [level=2] [ref=e90]: Complete Construction& Real Estate Solutions
            - paragraph [ref=e91]: From plan approval to project completion and property solutions, we offer a complete range of construction services under one roof.
          - link "View All Services" [ref=e93] [cursor=pointer]:
            - /url: /services
        - list "Services list" [ref=e96]:
          - listitem [ref=e97]:
            - article [ref=e98]:
              - link "01 Service Construction Turnkey residential and commercial building construction with supervised engineering quality, Highest Standards compliance, and transparent stage-wise schedules. Explore Building construction site with reinforced concrete framework in Coimbatore" [ref=e99] [cursor=pointer]:
                - /url: /services/building-construction
                - generic [ref=e100]:
                  - generic [ref=e101]:
                    - generic [ref=e102]:
                      - generic [ref=e103]: "01"
                      - generic [ref=e104]: Service
                    - heading "Construction" [level=3] [ref=e105]
                    - paragraph [ref=e106]: Turnkey residential and commercial building construction with supervised engineering quality, Highest Standards compliance, and transparent stage-wise schedules.
                  - generic [ref=e107]: Explore
                - img "Building construction site with reinforced concrete framework in Coimbatore" [ref=e112]
          - listitem [ref=e113]:
            - article [ref=e114]:
              - link "02 Service Consulting Independent civil engineering guidance on architectural plans, contractor scopes, material quality audits, and structural safety. Explore Civil engineering consultant reviewing architectural blueprints on site" [ref=e115] [cursor=pointer]:
                - /url: /services/construction-consulting
                - generic [ref=e116]:
                  - generic [ref=e117]:
                    - generic [ref=e118]:
                      - generic [ref=e119]: "02"
                      - generic [ref=e120]: Service
                    - heading "Consulting" [level=3] [ref=e121]
                    - paragraph [ref=e122]: Independent civil engineering guidance on architectural plans, contractor scopes, material quality audits, and structural safety.
                  - generic [ref=e123]: Explore
                - img "Civil engineering consultant reviewing architectural blueprints on site" [ref=e128]
          - listitem [ref=e129]:
            - article [ref=e130]:
              - link "03 Service LBS – Plan Approval Statutory building plan preparation and municipal submission led directly by a Registered LBS Engineer in full compliance with TNCDBR bylaws. Explore Registered LBS engineer preparing building plan approval drawings" [ref=e131] [cursor=pointer]:
                - /url: /services/lbs-plan-approval
                - generic [ref=e132]:
                  - generic [ref=e133]:
                    - generic [ref=e134]:
                      - generic [ref=e135]: "03"
                      - generic [ref=e136]: Service
                    - heading "LBS – Plan Approval" [level=3] [ref=e137]
                    - paragraph [ref=e138]: Statutory building plan preparation and municipal submission led directly by a Registered LBS Engineer in full compliance with TNCDBR bylaws.
                  - generic [ref=e139]: Explore
                - img "Registered LBS engineer preparing building plan approval drawings" [ref=e144]
          - listitem [ref=e145]:
            - article [ref=e146]:
              - link "04 Service Vastu Plan Scientifically oriented residential house plans harmonizing traditional Vastu principles with natural daylight, ventilation, and modern functional living. Explore Vastu compliant residential house floor plan layout with natural lighting" [ref=e147] [cursor=pointer]:
                - /url: /services/vastu-plan
                - generic [ref=e148]:
                  - generic [ref=e149]:
                    - generic [ref=e150]:
                      - generic [ref=e151]: "04"
                      - generic [ref=e152]: Service
                    - heading "Vastu Plan" [level=3] [ref=e153]
                    - paragraph [ref=e154]: Scientifically oriented residential house plans harmonizing traditional Vastu principles with natural daylight, ventilation, and modern functional living.
                  - generic [ref=e155]: Explore
                - img "Vastu compliant residential house floor plan layout with natural lighting" [ref=e160]
          - listitem [ref=e161]:
            - article [ref=e162]:
              - link "05 Service 3D Elevation High-definition photorealistic 3D exterior visualization, contemporary facade concepts, lighting simulations, and material selection before site work. Explore Photorealistic 3D elevation design for modern luxury villa in Coimbatore" [ref=e163] [cursor=pointer]:
                - /url: /services/3d-elevation-design
                - generic [ref=e164]:
                  - generic [ref=e165]:
                    - generic [ref=e166]:
                      - generic [ref=e167]: "05"
                      - generic [ref=e168]: Service
                    - heading "3D Elevation" [level=3] [ref=e169]
                    - paragraph [ref=e170]: High-definition photorealistic 3D exterior visualization, contemporary facade concepts, lighting simulations, and material selection before site work.
                  - generic [ref=e171]: Explore
                - img "Photorealistic 3D elevation design for modern luxury villa in Coimbatore" [ref=e176]
          - listitem [ref=e177]:
            - article [ref=e178]:
              - link "06 Service Bank Loan Estimate Bank-compliant itemized civil engineering estimates and stage-wise Bill of Quantities (BOQ) prepared for fast housing loan approvals. Explore Civil engineer preparing bank loan estimate and stage wise BOQ documents" [ref=e179] [cursor=pointer]:
                - /url: /services/bank-loan-estimate
                - generic [ref=e180]:
                  - generic [ref=e181]:
                    - generic [ref=e182]:
                      - generic [ref=e183]: "06"
                      - generic [ref=e184]: Service
                    - heading "Bank Loan Estimate" [level=3] [ref=e185]
                    - paragraph [ref=e186]: Bank-compliant itemized civil engineering estimates and stage-wise Bill of Quantities (BOQ) prepared for fast housing loan approvals.
                  - generic [ref=e187]: Explore
                - img "Civil engineer preparing bank loan estimate and stage wise BOQ documents" [ref=e192]
          - listitem [ref=e193]:
            - article [ref=e194]:
              - link "07 Service DTCP / LPA Technical layout planning, open space reservations, documentation coordination, and procedural guidance for DTCP and LPA approvals. Explore DTCP and LPA layout approval master plan and technical survey documentation" [ref=e195] [cursor=pointer]:
                - /url: /services/dtcp-lpa-approval
                - generic [ref=e196]:
                  - generic [ref=e197]:
                    - generic [ref=e198]:
                      - generic [ref=e199]: "07"
                      - generic [ref=e200]: Service
                    - heading "DTCP / LPA" [level=3] [ref=e201]
                    - paragraph [ref=e202]: Technical layout planning, open space reservations, documentation coordination, and procedural guidance for DTCP and LPA approvals.
                  - generic [ref=e203]: Explore
                - img "DTCP and LPA layout approval master plan and technical survey documentation" [ref=e208]
          - listitem [ref=e209]:
            - article [ref=e210]:
              - link "08 Service Real Estate Trusted local property guidance for buying and selling residential plots, villas, and commercial lands across Kinathukadavu and Coimbatore. Explore Residential property plot and modern villa real estate in Kinathukadavu" [ref=e211] [cursor=pointer]:
                - /url: /services/real-estate
                - generic [ref=e212]:
                  - generic [ref=e213]:
                    - generic [ref=e214]:
                      - generic [ref=e215]: "08"
                      - generic [ref=e216]: Service
                    - heading "Real Estate" [level=3] [ref=e217]
                    - paragraph [ref=e218]: Trusted local property guidance for buying and selling residential plots, villas, and commercial lands across Kinathukadavu and Coimbatore.
                  - generic [ref=e219]: Explore
                - img "Residential property plot and modern villa real estate in Kinathukadavu" [ref=e224]
    - region "YOUR JOURNEY TO A NEW HOME STARTS HERE" [ref=e225]:
      - generic [ref=e226]:
        - generic [ref=e227]:
          - generic [ref=e228]: How We Work • 5-Step Process
          - heading "YOUR JOURNEY TO A NEW HOME STARTS HERE" [level=2] [ref=e232]:
            - text: YOUR JOURNEY TO A
            - generic [ref=e233]: NEW HOME STARTS HERE
          - paragraph [ref=e234]: From initial site inspection to final key handover, experience a transparent, engineer-led process with zero hidden costs.
        - generic [ref=e235]:
          - generic [ref=e236] [cursor=pointer]:
            - img "Talk to us" [ref=e237]
            - generic [ref=e239]:
              - generic [ref=e240]: "01"
              - generic [ref=e241]: Talk to us
          - generic [ref=e248] [cursor=pointer]:
            - img "Design in 3D" [ref=e249]
            - generic [ref=e251]:
              - generic [ref=e252]: "02"
              - generic [ref=e253]: Design in 3D
          - generic [ref=e260] [cursor=pointer]:
            - img "Clear quotation" [ref=e261]
            - generic [ref=e263]:
              - generic [ref=e264]:
                - generic [ref=e265]:
                  - generic [ref=e266]: "03"
                  - generic [ref=e267]: Phase 03 • Transparency
                - generic [ref=e271]: Pre-construction
              - generic [ref=e275]:
                - heading "Clear quotation" [level=3] [ref=e276]
                - paragraph [ref=e277]: Itemised BOQ with Zero Hidden Costs
                - paragraph [ref=e278]: Every single material, brand specification, statutory fee, and stage-wise payment milestone is itemised clearly with zero hidden surprises or sudden price escalations.
                - generic [ref=e279]:
                  - generic [ref=e280]: Item-by-item material specifications
                  - generic [ref=e285]: Stage-wise payment roadmap
                  - generic [ref=e290]: Zero cost escalation guarantee
          - generic [ref=e295] [cursor=pointer]:
            - img "Build & follow live" [ref=e296]
            - generic [ref=e298]:
              - generic [ref=e299]: "04"
              - generic [ref=e300]: Build & follow live
          - generic [ref=e308] [cursor=pointer]:
            - img "Handover" [ref=e309]
            - generic [ref=e311]:
              - generic [ref=e312]: "05"
              - generic [ref=e313]: Handover
    - region "BUILDING HOMES WITH CARE, CLARITY AND CRAFT" [ref=e320]:
      - generic [ref=e321]:
        - generic [ref=e323]:
          - generic [ref=e324]:
            - link "View 3D Wireframe & Floor Planning" [ref=e326] [cursor=pointer]:
              - /url: /gallery
              - img "3D Wireframe & Floor Planning" [ref=e327]
              - generic [ref=e328]:
                - generic [ref=e329]: Design Phase
                - paragraph [ref=e330]: 3D Wireframe & Floor Planning
            - link "View Warm Contemporary Villa" [ref=e332] [cursor=pointer]:
              - /url: /gallery
              - img "Warm Contemporary Villa" [ref=e333]
              - generic [ref=e334]:
                - generic [ref=e335]: Residential
                - paragraph [ref=e336]: Warm Contemporary Villa
            - link "View Luxury Modern Residence" [ref=e338] [cursor=pointer]:
              - /url: /gallery
              - img "Luxury Modern Residence" [ref=e339]
              - generic [ref=e340]:
                - generic [ref=e341]: Turnkey Villa
                - paragraph [ref=e342]: Luxury Modern Residence
            - link "View Timber & Glass Villa" [ref=e344] [cursor=pointer]:
              - /url: /gallery
              - img "Timber & Glass Villa" [ref=e345]
              - generic [ref=e346]:
                - generic [ref=e347]: Residential
                - paragraph [ref=e348]: Timber & Glass Villa
            - link "View Flagship Luxury Estate" [ref=e350] [cursor=pointer]:
              - /url: /gallery
              - img "Flagship Luxury Estate" [ref=e351]
              - generic [ref=e352]:
                - generic [ref=e353]: Turnkey Architecture
                - paragraph [ref=e354]: Flagship Luxury Estate
            - link "View Modern Minimalist Home" [ref=e356] [cursor=pointer]:
              - /url: /gallery
              - img "Modern Minimalist Home" [ref=e357]
              - generic [ref=e358]:
                - generic [ref=e359]: Residential
                - paragraph [ref=e360]: Modern Minimalist Home
            - link "View Coastal Terrace Residence" [ref=e362] [cursor=pointer]:
              - /url: /gallery
              - img "Coastal Terrace Residence" [ref=e363]
              - generic [ref=e364]:
                - generic [ref=e365]: Villa Design
                - paragraph [ref=e366]: Coastal Terrace Residence
            - link "View Hillside Stone Villa" [ref=e368] [cursor=pointer]:
              - /url: /gallery
              - img "Hillside Stone Villa" [ref=e369]
              - generic [ref=e370]:
                - generic [ref=e371]: Turnkey Villa
                - paragraph [ref=e372]: Hillside Stone Villa
            - link "View 3D Elevation & Lighting" [ref=e374] [cursor=pointer]:
              - /url: /gallery
              - img "3D Elevation & Lighting" [ref=e375]
              - generic [ref=e376]:
                - generic [ref=e377]: Elevation Design
                - paragraph [ref=e378]: 3D Elevation & Lighting
          - generic [ref=e379]:
            - generic [ref=e380]: About SKI Construction
            - heading "BUILDING HOMES WITH CARE, CLARITY AND CRAFT" [level=2] [ref=e384]:
              - text: BUILDING HOMES WITH
              - generic [ref=e385]: CARE, CLARITY AND CRAFT
            - paragraph [ref=e386]: SKI Construction is a design-and-build team from Kinathukadavu, Coimbatore. We listen first, design in 3D, quote every item clearly and build with updates you can see.
            - link "What we do" [ref=e387] [cursor=pointer]:
              - /url: /services
        - generic [ref=e393]:
          - generic [ref=e394]:
            - heading "One team" [level=3] [ref=e395]
            - paragraph [ref=e396]: Plan, 3D, structure and interiors under one roof
          - generic [ref=e397]:
            - heading "Coimbatore-ready" [level=3] [ref=e398]
            - paragraph [ref=e399]: Designed for our rain, sun and local plot sizes
          - generic [ref=e400]:
            - heading "Open pricing" [level=3] [ref=e401]
            - paragraph [ref=e402]: Itemised quotes and stage-wise payments
          - generic [ref=e403]:
            - heading "Always informed" [level=3] [ref=e404]
            - paragraph [ref=e405]: Photos and progress directly from Er. Satheeshkumar
    - region "Company statistics" [ref=e406]:
      - generic [ref=e408]:
        - generic [ref=e413]:
          - generic [ref=e414]: "16"
          - generic [ref=e416]: Years of Experience
        - generic [ref=e423]:
          - generic [ref=e424]:
            - generic [ref=e425]: "100"
            - generic [ref=e426]: +
          - generic [ref=e427]: Projects Completed
        - generic [ref=e435]:
          - generic [ref=e436]:
            - generic [ref=e437]: "500"
            - generic [ref=e438]: +
          - generic [ref=e439]: Happy Clients
        - generic [ref=e445]:
          - generic [ref=e446]: Coimbatore
          - generic [ref=e448]: Our Base
    - region "Architectural Project Gallery (Photos & Videos)" [ref=e449]:
      - generic [ref=e450]:
        - paragraph [ref=e451]: Project Gallery & Walkthroughs
        - heading "Curious What Else We've Built?" [level=2] [ref=e452]
        - paragraph [ref=e453]: Explore our interactive showcase of on-site construction videos, 3D elevation walkthroughs, and completed luxury villa photographs.
        - generic [ref=e454]:
          - button "All Perspectives (12)" [ref=e455] [cursor=pointer]
          - button "Project Videos (6)" [ref=e456] [cursor=pointer]
          - button "Photo Gallery (6)" [ref=e459] [cursor=pointer]
        - link "See Full Gallery & Videos" [ref=e463] [cursor=pointer]:
          - /url: /gallery
      - region "Architectural projects carousel" [ref=e468]:
        - button "Previous gallery item" [ref=e469] [cursor=pointer]
        - button "Next gallery item" [ref=e472] [cursor=pointer]
        - generic [ref=e475]:
          - generic:
            - generic [ref=e476] [cursor=pointer]:
              - img "Aishwarya Galaxy 152 & 153 - Site Structural Progress" [ref=e477]
              - generic:
                - generic: Residential Villa
                - button "Expand video in popup" [ref=e479]
              - button "Play video in layout" [ref=e485]
              - generic:
                - generic: CLICK TO PLAY
                - heading "Aishwarya Galaxy 152 & 153 - Site Structural Progress" [level=3]
            - generic [ref=e488] [cursor=pointer]:
              - img "AJ Avenue Krishnan Site - Column & Beam Reinforcement" [ref=e489]
              - generic:
                - generic: Residential Villa
                - generic [ref=e490]: Photo
              - generic:
                - generic: VIEW PHOTO
                - heading "AJ Avenue Krishnan Site - Column & Beam Reinforcement" [level=3]
            - generic [ref=e496] [cursor=pointer]:
              - img "Ganesh & Tharani SK Garden - Slab Casting & Shuttering" [ref=e497]
              - generic:
                - generic: Residential Villa
                - button "Expand video in popup" [ref=e499]
              - button "Play video in layout" [ref=e505]
              - generic:
                - generic: CLICK TO PLAY
                - heading "Ganesh & Tharani SK Garden - Slab Casting & Shuttering" [level=3]
            - generic [ref=e508] [cursor=pointer]:
              - img "Sivaperumal Aishwarya Galaxy - Exterior Masonry & Plastering" [ref=e509]
              - generic:
                - generic: Turnkey Home
                - generic [ref=e510]: Photo
              - generic:
                - generic: VIEW PHOTO
                - heading "Sivaperumal Aishwarya Galaxy - Exterior Masonry & Plastering" [level=3]
            - generic [ref=e516] [cursor=pointer]:
              - img "Ramaraj Thamarai Site - Plinth Beam & Foundation Concrete" [ref=e517]
              - generic:
                - generic: Site Construction
                - button "Expand video in popup" [ref=e519]
              - button "Play video in layout" [ref=e525]
              - generic:
                - generic: CLICK TO PLAY
                - heading "Ramaraj Thamarai Site - Plinth Beam & Foundation Concrete" [level=3]
            - generic [ref=e528] [cursor=pointer]:
              - img "RS Road Site Kinathukadavu - Modern Residential Structure" [ref=e529]
              - generic:
                - generic: Kinathukadavu Site
                - generic [ref=e530]: Photo
              - generic:
                - generic: VIEW PHOTO
                - heading "RS Road Site Kinathukadavu - Modern Residential Structure" [level=3]
            - generic [ref=e536] [cursor=pointer]:
              - img "Senthor Garden 49 - First Floor Slab Concrete Pour" [ref=e537]
              - generic:
                - generic: Ongoing Project
                - button "Expand video in popup" [ref=e539]
              - button "Play video in layout" [ref=e545]
              - generic:
                - generic: CLICK TO PLAY
                - heading "Senthor Garden 49 - First Floor Slab Concrete Pour" [level=3]
            - generic [ref=e548] [cursor=pointer]:
              - img "Sadhasivam Site Muthugoundanur - Structural Handover" [ref=e549]
              - generic:
                - generic: Turnkey Project
                - generic [ref=e550]: Photo
              - generic:
                - generic: VIEW PHOTO
                - heading "Sadhasivam Site Muthugoundanur - Structural Handover" [level=3]
            - generic [ref=e556] [cursor=pointer]:
              - img "Kangayam Site - Heavy Structural RCC Work & Inspection" [ref=e557]
              - generic:
                - generic: Structural Construction
                - button "Expand video in popup" [ref=e559]
              - button "Play video in layout" [ref=e565]
              - generic:
                - generic: CLICK TO PLAY
                - heading "Kangayam Site - Heavy Structural RCC Work & Inspection" [level=3]
            - generic [ref=e568] [cursor=pointer]:
              - img "Site No 27 Senthor KKD - Footing & Basement Work" [ref=e569]
              - generic:
                - generic: Individual Villa
                - generic [ref=e570]: Photo
              - generic:
                - generic: VIEW PHOTO
                - heading "Site No 27 Senthor KKD - Footing & Basement Work" [level=3]
            - generic [ref=e576] [cursor=pointer]:
              - img "Sivaperumal Aishwarya Galaxy - On-Site Walkthrough & Finishing" [ref=e577]
              - generic:
                - generic: Turnkey Villa
                - button "Expand video in popup" [ref=e579]
              - button "Play video in layout" [ref=e585]
              - generic:
                - generic: CLICK TO PLAY
                - heading "Sivaperumal Aishwarya Galaxy - On-Site Walkthrough & Finishing" [level=3]
            - generic [ref=e588] [cursor=pointer]:
              - img "Site Celebration & Engineering Team - Kinathukadavu" [ref=e589]
              - generic:
                - generic: Team & Events
                - generic [ref=e590]: Photo
              - generic:
                - generic: VIEW PHOTO
                - heading "Site Celebration & Engineering Team - Kinathukadavu" [level=3]
      - generic [ref=e597]:
        - generic [ref=e598]:
          - generic [ref=e602]: "#01"
          - heading "Strategy & Planning" [level=3] [ref=e608]
        - generic [ref=e609]:
          - generic [ref=e613]: "#02"
          - heading "Design & Development" [level=3] [ref=e623]
        - generic [ref=e624]:
          - generic [ref=e628]: "#03"
          - heading "Launch & Growth" [level=3] [ref=e636]
        - generic [ref=e637]:
          - generic [ref=e638]: "#04"
          - heading "Ongoing Support" [level=3] [ref=e644]
    - region "The SKI Construction Advantage" [ref=e645]:
      - generic [ref=e646]:
        - generic [ref=e647]:
          - paragraph [ref=e648]: Why choose us
          - heading "The SKI Construction Advantage" [level=2] [ref=e649]
          - paragraph [ref=e650]: Engineering expertise, municipal compliance, and transparent financial estimates for every homeowner.
        - list [ref=e651]:
          - listitem [ref=e652]:
            - article [ref=e653]:
              - generic [ref=e661]:
                - heading "Engineering Expertise" [level=3] [ref=e662]
                - paragraph [ref=e663]: Led by a registered LBS engineer with DCE and BE qualifications.
          - listitem [ref=e665]:
            - article [ref=e666]:
              - generic [ref=e671]:
                - heading "Quality Assurance" [level=3] [ref=e672]
                - paragraph [ref=e673]: Plans, materials and workmanship checked at each stage of the build.
          - listitem [ref=e675]:
            - article [ref=e676]:
              - generic [ref=e681]:
                - heading "Transparent Process" [level=3] [ref=e682]
                - paragraph [ref=e683]: Clear estimates, milestones and documentation shared with you.
          - listitem [ref=e685]:
            - article [ref=e686]:
              - generic [ref=e691]:
                - heading "Timely Delivery" [level=3] [ref=e692]
                - paragraph [ref=e693]: Schedules agreed up front and tracked against actual progress.
    - region "Client testimonials" [ref=e695]:
      - generic [ref=e697]:
        - generic [ref=e698]:
          - generic [ref=e699]: 5.0 Rating from Coimbatore Homeowners
          - generic [ref=e712]:
            - generic [ref=e713]: Client Testimonials
            - heading "Real Stories from Happy Homeowners" [level=2] [ref=e718]
          - paragraph [ref=e719]: Hear what clients in Kinathukadavu, Coimbatore and Pollachi say about our architectural planning, DTCP / LPA approvals, and turnkey building construction.
          - list [ref=e720]:
            - listitem [ref=e721]:
              - generic [ref=e725]: 100% On-Time Handover with Quality Checklist
            - listitem [ref=e726]:
              - generic [ref=e730]: Direct Site Supervision by Registered LBS Engineer
            - listitem [ref=e731]:
              - generic [ref=e735]: Zero Hidden Costs — Stage-wise Payment Schedule
          - link "Start Your Construction Plan" [ref=e737] [cursor=pointer]:
            - /url: /contact
        - generic [ref=e742]:
          - figure "Client Testimonials" [ref=e743]:
            - generic [ref=e744]: 5.0 / 5.0
            - blockquote [ref=e760]: “Er. Satheeshkumar guided us right from DTCP approval and 3D elevation to the final key handover. There were zero hidden costs and the structural quality of materials was exceptional.”
            - generic [ref=e761]:
              - generic [ref=e762]:
                - generic [aria-hidden] [ref=e763]: RK
                - generic [ref=e764]:
                  - generic [ref=e765]: R. Karthik & Revathi
                  - generic [ref=e766]: Kinathukadavu, Coimbatore
              - generic [ref=e767]:
                - button "Previous testimonial" [ref=e768] [cursor=pointer]
                - button "Next testimonial" [ref=e771] [cursor=pointer]
          - group "Choose testimonial" [ref=e774]:
            - button "Show review 1" [ref=e775] [cursor=pointer]
            - button "Show review 2" [ref=e777] [cursor=pointer]
            - button "Show review 3" [ref=e779] [cursor=pointer]
            - button "Show review 4" [ref=e781] [cursor=pointer]
    - region "Got Questions About Building or Approvals?" [ref=e783]:
      - generic [ref=e785]:
        - generic [ref=e786]:
          - generic [ref=e787]: Frequently Asked Questions
          - heading "Got Questions About Building or Approvals?" [level=2] [ref=e792]
          - paragraph [ref=e793]: Find clear, honest answers about our construction process, Registered LBS plan approvals, Vastu plans, and engineering consulting services in Kinathukadavu and Coimbatore.
        - generic [ref=e794]:
          - generic [ref=e795]:
            - button "What services does SKI Construction provide in Kinathukadavu and Coimbatore?" [expanded] [ref=e796]
            - paragraph [ref=e801]: "SKI Construction provides 8 verified core services under one roof: turnkey residential and commercial Building Construction, independent Civil Engineering Consulting, statutory Registered LBS Plan Approval, scientific Vastu House Planning, photorealistic 3D Elevation Design, bank-compliant Bank Loan Estimates, DTCP / LPA layout and building approval assistance, and local Real Estate property guidance across Kinathukadavu, Coimbatore, and Pollachi."
          - button "Who leads and supervises construction projects at SKI Construction?" [ref=e803]
          - button "How does the LBS building plan approval process work in Coimbatore?" [ref=e809]
          - button "Are your bank loan estimates accepted by nationalized and private banks?" [ref=e815]
          - button "What is the benefit of getting a 3D elevation design before construction?" [ref=e821]
          - button "Does SKI Construction assist with DTCP and LPA layout approvals?" [ref=e827]
    - region "Ready to Build Your Dream Project?" [ref=e832]:
      - generic [ref=e833]:
        - generic [ref=e834]:
          - heading "Ready to Build Your Dream Project?" [level=2] [ref=e835]
          - paragraph [ref=e836]: Get expert consultation, plan approval and a tailor-made construction solution.
        - generic [ref=e837]:
          - link "Call +91 8526 224354" [ref=e838] [cursor=pointer]:
            - /url: tel:+918526224354
            - text: +91 8526 224354
          - link "Get a Free Quote" [ref=e841] [cursor=pointer]:
            - /url: /contact
  - contentinfo [ref=e844]:
    - generic [ref=e846]:
      - generic [ref=e847]:
        - link "SKI Construction, go to home page" [ref=e850] [cursor=pointer]:
          - /url: /
          - img "SKI Construction - Build With Quality" [ref=e852]
        - paragraph [ref=e853]: Delivering turnkey residential & commercial construction, realistic 3D elevation designs, and statutory LBS/DTCP plan approvals across Coimbatore, Kinathukadavu, and surrounding areas.
        - generic [ref=e854]:
          - link "WhatsApp SKI Construction" [ref=e855] [cursor=pointer]:
            - /url: https://wa.me/918526224354?text=Hello%20Er.%20D.%20Satheeshkumar%2C%20I%20would%20like%20to%20consult%20about%20construction%20and%20elevation%20services%20for%20my%20site%20in%20Coimbatore.
          - link "Call +91 8526 224354" [ref=e858] [cursor=pointer]:
            - /url: tel:+918526224354
          - link "Email skiconstruction.cbe@gmail.com" [ref=e861] [cursor=pointer]:
            - /url: mailto:skiconstruction.cbe@gmail.com
          - link "Find us on Google Maps" [ref=e865] [cursor=pointer]:
            - /url: https://www.google.com/maps/dir/?api=1&destination=SKI%20Construction%2C%20Near%20MLA%20Office%2C%20Krishnasamypuram%2C%20Kinathukadavu%2C%20Coimbatore%20642109
          - link "Instagram" [ref=e869] [cursor=pointer]:
            - /url: https://www.instagram.com/skiconstruction
          - link "Facebook" [ref=e873] [cursor=pointer]:
            - /url: https://www.facebook.com/SkiconstructionCbe
      - generic [ref=e876]:
        - heading "Our Services" [level=4] [ref=e879]
        - list [ref=e880]:
          - listitem [ref=e881]:
            - link "Construction" [ref=e882] [cursor=pointer]:
              - /url: /services/building-construction
          - listitem [ref=e886]:
            - link "Consulting" [ref=e887] [cursor=pointer]:
              - /url: /services/construction-consulting
          - listitem [ref=e891]:
            - link "LBS – Plan Approval" [ref=e892] [cursor=pointer]:
              - /url: /services/lbs-plan-approval
          - listitem [ref=e896]:
            - link "Vastu Plan" [ref=e897] [cursor=pointer]:
              - /url: /services/vastu-plan
          - listitem [ref=e901]:
            - link "3D Elevation" [ref=e902] [cursor=pointer]:
              - /url: /services/3d-elevation-design
          - listitem [ref=e906]:
            - link "Bank Loan Estimate" [ref=e907] [cursor=pointer]:
              - /url: /services/bank-loan-estimate
          - listitem [ref=e911]:
            - link "DTCP / LPA" [ref=e912] [cursor=pointer]:
              - /url: /services/dtcp-lpa-approval
          - listitem [ref=e916]:
            - link "Real Estate" [ref=e917] [cursor=pointer]:
              - /url: /services/real-estate
      - generic [ref=e921]:
        - heading "Navigation" [level=4] [ref=e924]
        - list [ref=e925]:
          - listitem [ref=e926]:
            - link "Home" [ref=e927] [cursor=pointer]:
              - /url: /
          - listitem [ref=e931]:
            - link "About" [ref=e932] [cursor=pointer]:
              - /url: /about
          - listitem [ref=e936]:
            - link "Services" [ref=e937] [cursor=pointer]:
              - /url: /services
          - listitem [ref=e941]:
            - link "Projects" [ref=e942] [cursor=pointer]:
              - /url: /projects
          - listitem [ref=e946]:
            - link "Gallery" [ref=e947] [cursor=pointer]:
              - /url: /gallery
          - listitem [ref=e951]:
            - link "Contact" [ref=e952] [cursor=pointer]:
              - /url: /contact
      - generic [ref=e956]:
        - heading "Visit & Contact" [level=4] [ref=e959]
        - generic [ref=e960]:
          - generic [ref=e966]:
            - generic [ref=e967]: SKI Construction Office
            - text: Near MLA Office, Krishnasamypuram,Kinathukadavu, Coimbatore – 642109, Tamil Nadu, India
          - link "Open in Google Maps" [ref=e968] [cursor=pointer]:
            - /url: https://www.google.com/maps/dir/?api=1&destination=SKI%20Construction%2C%20Near%20MLA%20Office%2C%20Krishnasamypuram%2C%20Kinathukadavu%2C%20Coimbatore%20642109
        - generic [ref=e974]:
          - link "+91 8526 224354" [ref=e975] [cursor=pointer]:
            - /url: tel:+918526224354
          - 'link "Office: +91 9384 224354" [ref=e980] [cursor=pointer]':
            - /url: tel:+919384224354
          - link "skiconstruction.cbe@gmail.com" [ref=e985] [cursor=pointer]:
            - /url: mailto:skiconstruction.cbe@gmail.com
        - generic [ref=e991]: "GSTIN: 33ECHPS1610H1ZT"
    - generic [ref=e998]:
      - generic [ref=e999]:
        - paragraph [ref=e1000]: © 2026 SKI Construction. All rights reserved.
        - generic [ref=e1001]: "|"
        - paragraph [ref=e1002]:
          - text: Crafted and Maintained by
          - link "Ikaslé Technologies" [ref=e1003] [cursor=pointer]:
            - /url: https://www.ikasletechnologies.com/
      - generic [ref=e1004]:
        - link "Privacy Policy" [ref=e1005] [cursor=pointer]:
          - /url: /privacy-policy
        - generic [aria-hidden] [ref=e1006]: ·
        - link "Terms & Conditions" [ref=e1007] [cursor=pointer]:
          - /url: /terms-and-conditions
        - generic [aria-hidden] [ref=e1008]: ·
        - link "Sitemap" [ref=e1009] [cursor=pointer]:
          - /url: /sitemap
      - button "Scroll back to top" [ref=e1010] [cursor=pointer]:
        - generic [ref=e1011]: Back to top
  - alert [ref=e1014]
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