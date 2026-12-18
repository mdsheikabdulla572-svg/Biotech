import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";
import { OrbitControls } from "https://cdn.jsdelivr.net/npm/three@0.160.0/examples/jsm/controls/OrbitControls.js";

const equipment = [
 {id:"centrifuge",name:"Centrifuge",ta:"மையவிலக்கு பிரிப்பான்",category:"Separation",icon:"◉",desc:"Separates components of a sample by spinning it at high speed, using differences in sedimentation behaviour.",taDesc:"மாதிரியை வேகமாகச் சுழற்றுவதன் மூலம் அதன் கூறுகளைப் பிரிக்க உதவும் ஆய்வகக் கருவி.",principle:"Centrifugal acceleration causes suspended particles to move at different rates. Separation depends on factors such as particle size, density, medium and rotor conditions.",taPrinciple:"மையவிலக்கு முடுக்கம் காரணமாக மாதிரியில் உள்ள துகள்கள் வெவ்வேறு வேகத்தில் நகர்கின்றன. துகள்களின் அளவு, அடர்த்தி மற்றும் பயன்படுத்தப்படும் அமைப்பு போன்றவை பிரிப்பை பாதிக்கின்றன.",parts:["Rotor – holds the sample containers","Motor and drive – produce rotation","Lid and safety interlock – enclose the rotor","Control panel – displays operating settings"],taParts:["Rotor – மாதிரி குழாய்களைத் தாங்கும் பகுதி","Motor – சுழற்சியை உருவாக்கும் பகுதி","Lid and safety interlock – பாதுகாப்பு மூடி அமைப்பு","Control panel – அமைப்புகளைக் காட்டும் பகுதி"],applications:["Cell and organelle fractionation","Clarification of biological samples","Clinical and research sample preparation"],taApplications:["செல் மற்றும் செல் உறுப்புகளைப் பிரித்தல்","உயிரியல் மாதிரிகளைத் தெளிவாக்குதல்","மருத்துவ மற்றும் ஆராய்ச்சி மாதிரி தயாரிப்பு"]},
 {id:"vortex",name:"Vortex Mixer",ta:"வோர்டெக்ஸ் மிக்சர்",category:"Mixing",icon:"⟳",desc:"Mixes small liquid samples by creating a rapid circular vortex inside a tube or vial.",taDesc:"சிறிய திரவ மாதிரிகளை வேகமான சுழல் இயக்கத்தின் மூலம் கலக்க உதவும் கருவி.",principle:"An eccentric motor creates rapid orbital motion in the mixing head. Contact with the tube transfers this motion to the liquid and forms a vortex.",taPrinciple:"மோட்டாரின் விசித்திரச் சுழற்சி கலக்கும் தலையில் அதிர்வை உருவாக்குகிறது. குழாய் தொடும்போது அந்த இயக்கம் திரவத்திற்குப் பரவி சுழல் உருவாகிறது.",parts:["Mixing head or cup","Eccentric motor","Speed control","Base and housing"],taParts:["Mixing head – குழாயைத் தொடும் பகுதி","Eccentric motor – இயக்கத்தை உருவாக்கும் மோட்டார்","Speed control – வேகக் கட்டுப்பாடு","Base – கருவியின் அடிப்பகுதி"],applications:["Resuspending pellets","Mixing reagents","Homogenising small sample volumes"],taApplications:["துகள்களை மீண்டும் திரவத்தில் கலத்தல்","வேதிப்பொருட்களை கலத்தல்","சிறிய மாதிரிகளை ஒரேமாதிரியாக்குதல்"]},
 {id:"incubator",name:"Incubator",ta:"இன்குபேட்டர்",category:"Temperature Control",icon:"▣",desc:"Maintains a controlled environment so biological samples can be kept under defined conditions.",taDesc:"உயிரியல் மாதிரிகளுக்குத் தேவையான கட்டுப்படுத்தப்பட்ட சூழலைப் பராமரிக்கும் கருவி.",principle:"A control system monitors internal conditions and regulates heating, and in some models humidity or gas composition, around a set point.",taPrinciple:"கட்டுப்பாட்டு அமைப்பு உள்ளகச் சூழலை கண்காணித்து, தேவைக்கேற்ப வெப்பநிலையையும் சில மாடல்களில் ஈரப்பதம் அல்லது வாயுக் கலவையையும் ஒழுங்குபடுத்துகிறது.",parts:["Insulated chamber","Heating element","Temperature sensor","Controller and display"],taParts:["Insulated chamber – மாதிரிகள் வைக்கப்படும் அறை","Heating element – வெப்பத்தை உருவாக்கும் பகுதி","Temperature sensor – வெப்பநிலை உணரி","Controller – கட்டுப்பாட்டு அமைப்பு"],applications:["Microbial culture","Cell culture (model dependent)","Controlled sample storage"],taApplications:["நுண்ணுயிர் வளர்ப்பு","செல் வளர்ப்பு (கருவி வகையைப் பொறுத்து)","கட்டுப்படுத்தப்பட்ட மாதிரி பராமரிப்பு"]},
 {id:"stirrer",name:"Magnetic Stirrer",ta:"காந்தக் கலப்பான்",category:"Mixing",icon:"⟳",desc:"Mixes liquids using a rotating magnetic field that drives a small magnetic stir bar inside the vessel.",taDesc:"பாத்திரத்திற்குள் உள்ள காந்த stir bar-ஐ சுழற்றும் காந்தப்புலத்தின் மூலம் திரவத்தை கலக்கும் கருவி.",principle:"A rotating magnetic field beneath the platform couples with a magnetic stir bar, causing it to rotate and circulate the liquid.",taPrinciple:"மேடையின் கீழுள்ள சுழலும் காந்தப்புலம், பாத்திரத்திற்குள் உள்ள காந்த stir bar-ஐ இயக்கி திரவத்தைச் சுழற்றி கலக்கிறது.",parts:["Drive magnet and motor","Platform","Magnetic stir bar","Speed controller"],taParts:["Drive magnet – காந்த இயக்க அமைப்பு","Platform – பாத்திரம் வைக்கப்படும் மேடை","Magnetic stir bar – காந்தக் கலக்கும் குச்சி","Speed controller – வேகக் கட்டுப்பாடு"],applications:["Preparing buffers and solutions","Dissolving soluble reagents","Maintaining uniform mixtures"],taApplications:["Buffer மற்றும் கரைசல்கள் தயாரித்தல்","கரையக்கூடிய பொருட்களை கரைத்தல்","திரவக் கலவையை ஒரேமாதிரியாக வைத்தல்"]},
 {id:"fermenter",name:"Batch Fermenter",ta:"பேச் ஃபெர்மென்டர்",category:"Bioprocess",icon:"♧",desc:"A bioreactor used for batch cultivation, where nutrients are charged at the start and the culture runs as a closed batch.",taDesc:"ஊட்டச்சத்துகள் ஆரம்பத்திலேயே சேர்க்கப்பட்டு, ஒரு தொகுதியாக நொதித்தல் நடைபெறும் உயிர்வினைக் கலன்.",principle:"Microorganisms or cells convert nutrients into biomass or products under monitored conditions. Mixing, gas transfer and process control support the culture.",taPrinciple:"நுண்ணுயிரிகள் அல்லது செல்கள் ஊட்டச்சத்துகளை உயிர்த்திணிவு அல்லது தயாரிப்புகளாக மாற்றுகின்றன. கலத்தல், வாயுப் பரிமாற்றம் மற்றும் கட்டுப்பாட்டு அமைப்புகள் செயல்முறைக்கு உதவுகின்றன.",parts:["Vessel and head plate","Impeller and motor","Sparger","Sensors and control unit"],taParts:["Vessel – வளர்ப்பு நடைபெறும் கலன்","Impeller – கலக்கும் தண்டு மற்றும் இறக்கைகள்","Sparger – வாயுவை செலுத்தும் பகுதி","Sensors – செயல்முறை உணரிகள்"],applications:["Microbial product development","Enzyme and metabolite production","Bioprocess research and teaching"],taApplications:["நுண்ணுயிர் தயாரிப்பு ஆராய்ச்சி","என்சைம் மற்றும் வளர்சிதை மாற்றப் பொருள் தயாரிப்பு","உயிர்செயல்முறை ஆராய்ச்சி மற்றும் கற்பித்தல்"]},
 {id:"autoclave",name:"Autoclave",ta:"ஆட்டோக்ளேவ்",category:"Sterilization",icon:"▤",desc:"A sterilization system that uses saturated steam under pressure to achieve validated sterilization conditions.",taDesc:"அழுத்தத்தின் கீழ் நிறைவுற்ற நீராவியைப் பயன்படுத்தி சரிபார்க்கப்பட்ட கிருமி நீக்க நிலையை உருவாக்கும் கருவி.",principle:"Moist heat transfers energy efficiently and denatures essential cellular proteins. Effective cycles depend on validated time, temperature, load and steam penetration.",taPrinciple:"ஈர வெப்பம் செல்களின் முக்கிய புரதங்களைச் செயலிழக்கச் செய்கிறது. சரியான செயல்முறை நேரம், வெப்பநிலை, சுமை மற்றும் நீராவி ஊடுருவலைப் பொறுத்தது.",parts:["Sterilization chamber","Door and locking system","Steam and pressure controls","Temperature and pressure indicators"],taParts:["Sterilization chamber – கிருமி நீக்க அறை","Door and lock – கதவு மற்றும் பூட்டு அமைப்பு","Steam controls – நீராவி கட்டுப்பாடு","Indicators – வெப்பநிலை மற்றும் அழுத்தக் காட்டிகள்"],applications:["Sterilizing suitable laboratory media and tools","Decontamination of compatible waste","Microbiology teaching laboratories"],taApplications:["பொருத்தமான ஆய்வக ஊடகங்கள் மற்றும் கருவிகளை கிருமி நீக்கம் செய்தல்","பொருத்தமான கழிவுகளை மாசுநீக்கம் செய்தல்","நுண்ணுயிரியல் கற்பித்தல் ஆய்வகங்கள்"]},
 {id:"spectro",name:"Spectrophotometer",ta:"ஸ்பெக்ட்ரோஃபோட்டோமீட்டர்",category:"Analysis",icon:"▥",desc:"Measures how much light a sample absorbs or transmits at selected wavelengths.",taDesc:"குறிப்பிட்ட அலைநீளத்தில் ஒரு மாதிரி ஒளியை எவ்வளவு உறிஞ்சுகிறது அல்லது கடத்துகிறது என்பதை அளவிடும் கருவி.",principle:"Light of a selected wavelength passes through a sample. The instrument compares incident and transmitted light to determine absorbance or transmittance.",taPrinciple:"தேர்ந்தெடுக்கப்பட்ட அலைநீள ஒளி மாதிரி வழியாக செல்கிறது. உள்ளே செல்லும் மற்றும் வெளியேறும் ஒளியை ஒப்பிட்டு உறிஞ்சல் அல்லது கடத்தலை கணக்கிடுகிறது.",parts:["Light source","Wavelength selector or monochromator","Sample holder","Detector and display"],taParts:["Light source – ஒளி மூலம்","Monochromator – அலைநீளத் தேர்வி","Sample holder – மாதிரி வைக்கும் பகுதி","Detector – ஒளி உணரி"],applications:["Estimating nucleic acid concentration","Protein assays","Monitoring colorimetric reactions"],taApplications:["நியூக்ளிக் அமில அளவை மதிப்பிடுதல்","புரத அளவீடுகள்","நிறமாற்ற வினைகளை கண்காணித்தல்"]},
 {id:"microscope",name:"Compound Microscope",ta:"கூட்டு நுண்ணோக்கி",category:"Analysis",icon:"⌕",desc:"Uses multiple lens systems to magnify small specimens for detailed observation.",taDesc:"சிறிய மாதிரிகளை பெரிதாக்கி விரிவாகப் பார்ப்பதற்கு பல லென்ஸ் அமைப்புகளைப் பயன்படுத்தும் கருவி.",principle:"The objective lens forms a magnified intermediate image, which is further magnified by the eyepiece.",taPrinciple:"Objective lens முதலில் பெரிதாக்கப்பட்ட இடைநிலைப் படத்தை உருவாக்குகிறது. Eyepiece அதை மேலும் பெரிதாக்குகிறது.",parts:["Eyepiece","Objective lenses","Stage and clips","Illuminator and focus knobs"],taParts:["Eyepiece – கண் வழி பார்க்கும் லென்ஸ்","Objective lenses – பொருள் லென்ஸ்கள்","Stage – மாதிரி வைக்கும் மேடை","Illuminator and focus – ஒளி மற்றும் focus அமைப்பு"],applications:["Observing cells and microorganisms","Studying stained specimens","Teaching and laboratory research"],taApplications:["செல்கள் மற்றும் நுண்ணுயிரிகளைப் பார்வையிடுதல்","நிறமூட்டப்பட்ட மாதிரிகளை ஆய்வு செய்தல்","கற்பித்தல் மற்றும் ஆய்வக ஆராய்ச்சி"]},
 {id:"laminar",name:"Laminar Air Flow",ta:"லேமினார் ஏர் ஃப்ளோ",category:"Sterile Work",icon:"▱",desc:"Provides filtered, unidirectional airflow over a work surface to help protect suitable materials from contamination.",taDesc:"வடிகட்டப்பட்ட ஒரே திசை காற்றோட்டத்தைப் பணிமேல் வழங்கி பொருத்தமான மாதிரிகளை மாசுபாட்டிலிருந்து பாதுகாக்க உதவும் கருவி.",principle:"A fan moves air through a high-efficiency filter. The filtered air flows across the work zone in a controlled direction.",taPrinciple:"விசிறி காற்றை உயர் திறன் வடிகட்டி வழியாக செலுத்துகிறது. வடிகட்டப்பட்ட காற்று பணிப்பகுதியில் கட்டுப்படுத்தப்பட்ட திசையில் செல்கிறது.",parts:["Pre-filter","Blower","HEPA filter","Work surface and sash"],taParts:["Pre-filter – முதற்கட்ட வடிகட்டி","Blower – காற்றை நகர்த்தும் விசிறி","HEPA filter – உயர் திறன் வடிகட்டி","Work surface – பணிமேடை"],applications:["Aseptic transfer of suitable materials","Media and plate preparation","Clean work in teaching laboratories"],taApplications:["பொருத்தமான பொருட்களை aseptic முறையில் மாற்றுதல்","Media மற்றும் plate தயாரிப்பு","கற்பித்தல் ஆய்வகங்களில் சுத்தமான பணிகள்"]},
 {id:"rotavap",name:"Rotary Evaporator",ta:"ரோட்டரி எவாபரேட்டர்",category:"Separation",icon:"◌",desc:"Removes solvent from a solution through evaporation under reduced pressure, with rotation improving surface renewal.",taDesc:"குறைந்த அழுத்தத்தில் ஆவியாக்கம் செய்து கரைசலிலிருந்து கரைப்பானை நீக்கும் கருவி; சுழற்சி ஆவியாகும் பரப்பை மேம்படுத்துகிறது.",principle:"Reduced pressure lowers the solvent boiling point. Rotation spreads the liquid as a thin film, supporting efficient evaporation and condensation.",taPrinciple:"குறைந்த அழுத்தம் கரைப்பானின் கொதிநிலையை குறைக்கிறது. சுழற்சி திரவத்தை மெல்லிய படலமாகப் பரப்பி ஆவியாக்கம் மற்றும் குளிர்வித்தலை மேம்படுத்துகிறது.",parts:["Rotating flask and drive","Heating bath","Condenser","Receiving flask and vacuum connection"],taParts:["Rotating flask – சுழலும் குடுவை","Heating bath – வெப்பக் குளியல்","Condenser – ஆவியை திரவமாக்கும் பகுதி","Receiving flask – சேகரிக்கும் குடுவை"],applications:["Concentrating extracts","Solvent removal in research","Sample preparation"],taApplications:["சாறுகளை செறிவூட்டுதல்","ஆராய்ச்சியில் கரைப்பான் நீக்கம்","மாதிரி தயாரிப்பு"]}
,
 {id:"petri",name:"Petri Dish",ta:"பெட்ரி டிஷ்",category:"Sterile Work",icon:"◉",desc:"A shallow, lidded dish used to hold solid culture media for observing microbial growth.",taDesc:"நுண்ணுயிர் வளர்ச்சியைப் பார்வையிட திட வளர்ப்பு ஊடகத்தை வைக்கும் தட்டையான மூடியுள்ள பாத்திரம்.",principle:"A prepared culture medium provides nutrients and a surface on which suitable microorganisms can form visible colonies.",taPrinciple:"தயாரிக்கப்பட்ட வளர்ப்பு ஊடகம் நுண்ணுயிர்களுக்கு ஊட்டச்சத்தையும் காலனிகள் உருவாகும் மேற்பரப்பையும் வழங்குகிறது.",parts:["Base dish","Lid","Culture medium"],taParts:["அடிப்பகுதி","மூடி","வளர்ப்பு ஊடகம்"],applications:["Microbial culture observation","Colony isolation","Teaching demonstrations"],taApplications:["நுண்ணுயிர் வளர்ப்பைப் பார்வையிடுதல்","காலனிகளைத் தனிமைப்படுத்துதல்","கற்பித்தல் செய்முறைகள்"]},
 {id:"testtube",name:"Test Tube",ta:"சோதனைக் குழாய்",category:"General Labware",icon:"▯",desc:"A narrow cylindrical vessel used to contain, mix or observe small laboratory samples.",taDesc:"சிறிய ஆய்வக மாதிரிகளை வைக்க, கலக்க அல்லது பார்வையிடப் பயன்படும் உருளை வடிவக் குழாய்.",principle:"Its transparent walls allow visual observation while the narrow shape supports handling of small sample volumes.",taPrinciple:"இதன் ஒளிபுகும் சுவர்கள் மாதிரியைப் பார்வையிட உதவுகின்றன; குறுகிய வடிவம் சிறிய அளவு மாதிரிகளை கையாள உதவுகிறது.",parts:["Tube body","Rim","Rounded or flat base"],taParts:["குழாய் உடல்","வாய் விளிம்பு","வட்ட அல்லது தட்டையான அடிப்பகுதி"],applications:["Holding samples","Qualitative reactions","Small-volume mixing"],taApplications:["மாதிரிகளை வைத்தல்","தர அடிப்படையிலான வினைகள்","சிறிய அளவு கலத்தல்"]},
 {id:"beaker",name:"Laboratory Beaker",ta:"ஆய்வக பீக்கர்",category:"General Labware",icon:"▤",desc:"A wide-mouthed vessel used for holding, mixing and approximate measuring of liquids.",taDesc:"திரவங்களை வைக்கவும் கலக்கவும் தோராயமாக அளவிடவும் பயன்படும் அகன்ற வாய் கொண்ட பாத்திரம்.",principle:"Graduation marks provide approximate volume readings; the spout supports controlled pouring.",taPrinciple:"அளவுக் குறிகள் தோராயமான அளவைத் தருகின்றன; spout திரவத்தை ஊற்ற உதவுகிறது.",parts:["Cylindrical body","Graduation marks","Pouring spout","Flat base"],taParts:["உருளை வடிவ உடல்","அளவுக் குறிகள்","ஊற்றும் முனை","தட்டையான அடிப்பகுதி"],applications:["Preparing solutions","Mixing liquids","Heating compatible samples"],taApplications:["கரைசல்கள் தயாரித்தல்","திரவங்களை கலத்தல்","பொருத்தமான மாதிரிகளை சூடாக்குதல்"]},
 {id:"fridge",name:"Laboratory Refrigerator",ta:"ஆய்வக குளிர்சாதனப் பெட்டி",category:"Temperature Control",icon:"▯",desc:"Maintains a controlled cool storage environment for compatible laboratory materials.",taDesc:"பொருத்தமான ஆய்வகப் பொருட்களை குளிர்ந்த கட்டுப்படுத்தப்பட்ட சூழலில் பாதுகாக்கும் கருவி.",principle:"A refrigeration cycle removes heat from the insulated storage chamber and a thermostat regulates the temperature.",taPrinciple:"குளிரூட்டும் சுழற்சி சேமிப்பு அறையிலிருந்து வெப்பத்தை வெளியேற்றுகிறது; thermostat வெப்பநிலையை கட்டுப்படுத்துகிறது.",parts:["Insulated cabinet","Cooling system","Temperature sensor","Shelves and door seal"],taParts:["வெப்பத் தடுப்பு பெட்டி","குளிரூட்டும் அமைப்பு","வெப்பநிலை உணரி","அடுக்குகள் மற்றும் கதவு சீல்"],applications:["Reagent storage","Compatible media storage","Laboratory sample preservation"],taApplications:["Reagent சேமிப்பு","பொருத்தமான ஊடகங்கள் சேமிப்பு","ஆய்வக மாதிரிகளைப் பாதுகாத்தல்"]},
 {id:"waterbath",name:"Water Bath",ta:"வாட்டர் பாத்",category:"Temperature Control",icon:"▤",desc:"Provides relatively uniform heating by surrounding compatible containers with temperature-controlled water.",taDesc:"வெப்பநிலை கட்டுப்படுத்தப்பட்ட நீரில் பொருத்தமான பாத்திரங்களைச் சூழ வைத்து சீரான வெப்பத்தை வழங்கும் கருவி.",principle:"A heater and temperature controller maintain the water at a selected set point, transferring heat to immersed containers.",taPrinciple:"Heater மற்றும் temperature controller நீரைத் தேர்ந்தெடுத்த வெப்பநிலையில் வைத்திருந்து பாத்திரங்களுக்கு வெப்பத்தை மாற்றுகின்றன.",parts:["Water tank","Heating element","Temperature sensor","Controller and lid"],taParts:["நீர்த் தொட்டி","வெப்பமூட்டி","வெப்பநிலை உணரி","கட்டுப்படுத்தி மற்றும் மூடி"],applications:["Temperature-controlled incubation","Sample warming","Enzyme and reagent preparation"],taApplications:["வெப்பநிலை கட்டுப்படுத்தப்பட்ட incubation","மாதிரிகளை வெப்பப்படுத்துதல்","என்சைம் மற்றும் reagent தயாரிப்பு"]},
 {id:"phmeter",name:"pH Meter",ta:"pH மீட்டர்",category:"Analysis",icon:"⌁",desc:"Measures the acidity or alkalinity of a solution using an electrode system.",taDesc:"மின்முனை அமைப்பைப் பயன்படுத்தி கரைசலின் அமில அல்லது காரத் தன்மையை அளவிடும் கருவி.",principle:"A glass electrode develops a voltage related to hydrogen ion activity; the meter converts this signal into a pH reading.",taPrinciple:"Glass electrode உருவாக்கும் மின்னழுத்தம் ஹைட்ரஜன் அயன் செயல்பாட்டுடன் தொடர்புடையது; மீட்டர் அதை pH மதிப்பாக மாற்றுகிறது.",parts:["Glass electrode","Reference electrode","Meter display","Calibration controls"],taParts:["கண்ணாடி மின்முனை","Reference electrode","காட்சி திரை","Calibration கட்டுப்பாடுகள்"],applications:["Buffer preparation","Culture media checks","Solution quality control"],taApplications:["Buffer தயாரித்தல்","Culture media பரிசோதனை","கரைசல் தரக் கட்டுப்பாடு"]},
 {id:"balance",name:"Analytical Balance",ta:"அனலிட்டிக்கல் பேலன்ஸ்",category:"Analysis",icon:"⚖",desc:"Measures small masses with high resolution for laboratory preparation and analysis.",taDesc:"ஆய்வகத் தயாரிப்பு மற்றும் பகுப்பாய்விற்காக சிறிய நிறைகளைத் துல்லியமாக அளவிடும் கருவி.",principle:"An electromagnetic force compensation system balances the sample load and converts the required force into a mass reading.",taPrinciple:"Electromagnetic force compensation அமைப்பு மாதிரியின் சுமையை சமநிலைப்படுத்தி நிறை மதிப்பைக் காட்டுகிறது.",parts:["Weighing pan","Draft shield","Load cell system","Digital display"],taParts:["நிறை அளவிடும் தட்டு","காற்றுத் தடுப்பு உறை","Load cell அமைப்பு","டிஜிட்டல் திரை"],applications:["Preparing media and reagents","Analytical sample weighing","Research measurements"],taApplications:["ஊடகம் மற்றும் reagent தயாரித்தல்","பகுப்பாய்வு மாதிரி நிறை அளவீடு","ஆராய்ச்சி அளவீடுகள்"]},
 {id:"micropipette",name:"Micropipette",ta:"மைக்ரோபிப்பெட்",category:"General Labware",icon:"⇧",desc:"Transfers small, measured liquid volumes using a disposable tip and a piston-based mechanism.",taDesc:"Disposable tip மற்றும் piston அமைப்பின் மூலம் சிறிய அளவு திரவத்தை அளந்து மாற்றும் கருவி.",principle:"Piston displacement creates a controlled air cushion that aspirates and dispenses a selected liquid volume.",taPrinciple:"Piston இயக்கம் கட்டுப்படுத்தப்பட்ட காற்று இடைவெளியை உருவாக்கி தேர்ந்தெடுத்த திரவ அளவை உறிஞ்சி வெளியிட உதவுகிறது.",parts:["Plunger","Volume adjustment","Tip ejector","Disposable tip"],taParts:["Plunger","அளவு அமைப்பு","Tip ejector","ஒருமுறைப் பயன்பாட்டு tip"],applications:["Molecular biology workflows","Preparing reaction mixtures","Analytical sample transfer"],taApplications:["மூலக்கூறு உயிரியல் பணிகள்","வினைக் கலவைகள் தயாரித்தல்","பகுப்பாய்வு மாதிரிகளை மாற்றுதல்"]},
 {id:"shaker",name:"Orbital Shaker",ta:"ஆர்பிட்டல் ஷேக்கர்",category:"Mixing",icon:"⟳",desc:"Mixes vessels by moving a platform in a circular orbital path.",taDesc:"மேடையை வட்டப் பாதையில் நகர்த்தி பாத்திரங்களில் உள்ள திரவங்களை கலக்கும் கருவி.",principle:"A motor-driven eccentric mechanism moves the platform in a repeatable orbit, promoting mixing and mass transfer.",taPrinciple:"மோட்டார் இயக்கும் eccentric அமைப்பு மேடையை வட்டப் பாதையில் நகர்த்தி கலத்தல் மற்றும் mass transfer-ஐ ஊக்குவிக்கிறது.",parts:["Platform","Clamps","Drive motor","Speed controller"],taParts:["மேடை","பாத்திரப் பிடிப்புகள்","இயக்க மோட்டார்","வேகக் கட்டுப்பாடு"],applications:["Culture agitation","Solution mixing","Bioprocess studies"],taApplications:["வளர்ப்பு கலக்கம்","கரைசல் கலத்தல்","உயிர்செயல்முறை ஆய்வுகள்"]},
 {id:"colony",name:"Colony Counter",ta:"காலனி கவுண்டர்",category:"Analysis",icon:"◎",desc:"Assists counting visible microbial colonies on culture plates.",taDesc:"வளர்ப்பு தட்டுகளில் காணப்படும் நுண்ணுயிர் காலனிகளை எண்ண உதவும் கருவி.",principle:"A magnified or illuminated plate image helps the user identify and count separate colonies consistently.",taPrinciple:"பெரிதாக்கப்பட்ட அல்லது ஒளியூட்டப்பட்ட தட்டு படம் தனித்தனி காலனிகளை அடையாளம் கண்டு எண்ண உதவுகிறது.",parts:["Illuminated platform","Magnifier or camera","Counting interface","Display"],taParts:["ஒளியூட்டப்பட்ட மேடை","பெரிதாக்கி அல்லது கேமரா","எண்ணும் இடைமுகம்","திரை"],applications:["Colony enumeration","Microbiology practicals","Culture quality assessment"],taApplications:["காலனிகளை எண்ணுதல்","நுண்ணுயிரியல் செய்முறைகள்","வளர்ப்பு தர மதிப்பீடு"]}

];

const translations = {
 en:{navHome:"Home",navEquipment:"Equipment",navHow:"How it works",navAbout:"About",signIn:"Sign in",eyebrow:"THE INTERACTIVE BIOTECH LAB",heroLine1:"Explore the science",heroLine2:"behind the lab.",heroDescription:"Built for biotechnologists and biotechnology students. Explore laboratory equipment through interactive 3D models, clear scientific explanations and bilingual learning.",exploreEquipment:"Explore equipment",seeHow:"See how it works",heroProof:"A learning platform for biotechnologists",metricEquipment:"Equipment topics",metricLanguages:"Learning languages",metricExplore:"Explore from every angle",metricNote:"Built for curious biotech learners.",collectionEyebrow:"THE EQUIPMENT LIBRARY",collectionTitle:"Your lab, unlocked.",collectionDescription:"Choose an instrument to explore its purpose, key parts and working principle.",libraryCountLabel:"learning modules",searchPlaceholder:"Search equipment...",filterAll:"All",filterMixing:"Mixing",filterSeparation:"Separation",filterBioprocess:"Bioprocess",filterAnalysis:"Analysis",emptyState:"No equipment matches your search. Try another name.",learningEyebrow:"LEARN BY EXPLORING",learningTitle:"From a name on a page to the whole picture.",learningDescription:"Each equipment module is designed to connect the instrument you see with the science behind it.",browseLibrary:"Browse the library",stepOneTitle:"Explore the model",stepOneText:"Rotate and inspect the equipment in an interactive 3D viewer.",stepTwoTitle:"Understand the parts",stepTwoText:"Identify important components and learn what each one does.",stepThreeTitle:"Connect the science",stepThreeText:"Read the working principle, applications and safety notes.",aboutEyebrow:"OUR PURPOSE",aboutTitle:"Biotechnology should feel within reach.",aboutDescription:"BIOVERSE 3D is a bilingual learning concept that makes laboratory equipment easier to explore, understand and remember.",footerText:"A learning space for the next generation of biotech explorers.",backTop:"Back to top",interactiveModel:"INTERACTIVE MODEL",resetView:"Reset view ↺",viewerHint:"Drag to rotate · Scroll to zoom",tabPrinciple:"Principle",tabParts:"Key parts",tabApplications:"Applications",educationalNote:"Educational overview only. Always follow your institution's approved SOPs and equipment manual."},
 ta:{navHome:"முகப்பு",navEquipment:"கருவிகள்",navHow:"செயல்முறை",navAbout:"எங்களைப் பற்றி",signIn:"உள்நுழை",eyebrow:"இன்டராக்டிவ் பயோடெக் ஆய்வகம்",heroLine1:"ஆய்வக அறிவியலை",heroLine2:"ஆராய்ந்து அறிக.",heroDescription:"பயோடெக்னாலஜி மாணவர்கள் மற்றும் பயோடெக்னாலஜிஸ்ட்களுக்காக உருவாக்கப்பட்டது. 3D மாதிரிகள் மற்றும் தெளிவான விளக்கங்கள் மூலம் ஆய்வகக் கருவிகளை ஆராயுங்கள்.",exploreEquipment:"கருவிகளை ஆராயுங்கள்",seeHow:"எப்படி செயல்படுகிறது",heroProof:"பயோடெக்னாலஜிஸ்ட்களுக்கான கற்றல் தளம்",metricEquipment:"கருவிப் பாடங்கள்",metricLanguages:"கற்றல் மொழிகள்",metricExplore:"எல்லா கோணங்களிலும் பாருங்கள்",metricNote:"ஆர்வமுள்ள பயோடெக் மாணவர்களுக்காக.",collectionEyebrow:"கருவிகள் தொகுப்பு",collectionTitle:"உங்கள் ஆய்வகம் திறக்கிறது.",collectionDescription:"கருவியின் நோக்கம், முக்கிய பாகங்கள் மற்றும் செயல்பாட்டுக் கொள்கையை அறியத் தேர்வு செய்யுங்கள்.",libraryCountLabel:"கற்றல் தொகுதிகள்",searchPlaceholder:"கருவியைத் தேடுங்கள்...",filterAll:"அனைத்தும்",filterMixing:"கலத்தல்",filterSeparation:"பிரித்தல்",filterBioprocess:"உயிர்செயல்முறை",filterAnalysis:"பகுப்பாய்வு",emptyState:"பொருத்தமான கருவி கிடைக்கவில்லை. வேறு பெயரைத் தேடுங்கள்.",learningEyebrow:"ஆராய்ந்து கற்றுக்கொள்ளுங்கள்",learningTitle:"பெயரிலிருந்து முழுமையான புரிதலுக்கு.",learningDescription:"ஒவ்வொரு கருவியின் பின்னால் உள்ள அறிவியலைப் புரிந்துகொள்ளும் வகையில் இந்தப் பாடங்கள் அமைக்கப்பட்டுள்ளன.",browseLibrary:"கருவிகளைப் பாருங்கள்",stepOneTitle:"3D மாதிரியை ஆராயுங்கள்",stepOneText:"கருவியைச் சுழற்றி பல கோணங்களில் பாருங்கள்.",stepTwoTitle:"பாகங்களைப் புரிந்துகொள்ளுங்கள்",stepTwoText:"முக்கிய பாகங்களையும் அவற்றின் பணிகளையும் அறியுங்கள்.",stepThreeTitle:"அறிவியலை இணைத்துப் பாருங்கள்",stepThreeText:"செயல்பாட்டுக் கொள்கை, பயன்பாடுகள் மற்றும் பாதுகாப்புக் குறிப்புகளைப் படியுங்கள்.",aboutEyebrow:"எங்கள் நோக்கம்",aboutTitle:"பயோடெக்னாலஜி அனைவருக்கும் எளிதாகட்டும்.",aboutDescription:"BIOVERSE 3D என்பது ஆய்வகக் கருவிகளை ஆராயவும் புரிந்துகொள்ளவும் நினைவில் வைத்துக்கொள்ளவும் உதவும் இருமொழிக் கற்றல் தளம்.",footerText:"அடுத்த தலைமுறை பயோடெக் மாணவர்களுக்கான கற்றல் தளம்.",backTop:"மேலே செல்ல",interactiveModel:"இன்டராக்டிவ் 3D மாதிரி",resetView:"மீட்டமை ↺",viewerHint:"சுழற்ற இழுக்கவும் · பெரிதாக்க scroll செய்யவும்",tabPrinciple:"கொள்கை",tabParts:"முக்கிய பாகங்கள்",tabApplications:"பயன்பாடுகள்",educationalNote:"இது கல்வி நோக்கத்திற்கான மேலோட்ட விளக்கம் மட்டுமே. உங்கள் நிறுவனத்தின் அங்கீகரிக்கப்பட்ட SOP மற்றும் கருவி கையேட்டைப் பின்பற்றுங்கள்."}
};

let language = "en";
let activeFilter = "All";
let selectedEquipment = equipment[0];
let sceneBundle = null;
let activeTab = "principle";

const grid = document.querySelector("#equipmentGrid");
const searchInput = document.querySelector("#equipmentSearch");
const modal = document.querySelector("#equipmentModal");
const toast = document.querySelector("#toast");

function t(key){return translations[language][key] || key;}
function renderText(){
 document.documentElement.lang = language;
 document.querySelectorAll("[data-i18n]").forEach(el=>{const key=el.dataset.i18n;if(translations[language][key])el.textContent=translations[language][key];});
 document.querySelectorAll("[data-i18n-placeholder]").forEach(el=>{el.placeholder=t(el.dataset.i18nPlaceholder);});
 document.querySelector("#languageToggle").textContent=language==="en"?"தமிழ்":"English";
 renderEquipment();
 if(!modal.classList.contains("hidden")) renderModalContent();
}
function equipmentThumb(item){
 const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="120" height="100" viewBox="0 0 120 100"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop stop-color="#174b5a"/><stop offset="1" stop-color="#0a2638"/></linearGradient></defs><rect width="120" height="100" rx="14" fill="url(#g)"/><circle cx="60" cy="50" r="31" fill="none" stroke="#65d9c4" stroke-opacity=".28"/><text x="60" y="65" text-anchor="middle" font-size="43" fill="#9af0df" font-family="Arial">${item.icon}</text><path d="M16 82h88" stroke="#65d9c4" stroke-opacity=".25"/></svg>`;
 return "data:image/svg+xml;charset=UTF-8,"+encodeURIComponent(svg);
}
function renderEquipment(){
 const query=searchInput.value.trim().toLowerCase();
 const filtered=equipment.filter(item=>{
  const matchesFilter=activeFilter==="All"||item.category===activeFilter||(activeFilter==="Analysis"&&item.category==="Sterile Work");
  const matchesQuery=[item.name,item.ta,item.category,item.desc].join(" ").toLowerCase().includes(query);
  return matchesFilter&&matchesQuery;
 });
 grid.innerHTML=filtered.map(item=>`<button class="equipment-card" type="button" data-id="${item.id}" aria-label="Explore ${item.name}">
  <div class="card-top"><span class="card-index">BIOVERSE / EQ-${String(equipment.indexOf(item)+1).padStart(2,"0")}</span></div>
  <div class="card-bottom"><img class="card-thumb" src="${equipmentThumb(item)}" alt="" loading="lazy"><div class="card-info"><span class="card-category">${item.category}</span><h3>${language==="en"?item.name:item.ta}</h3></div><span class="card-arrow">↗</span></div></button>`).join("");
 document.querySelector("#equipmentCount").textContent=String(filtered.length).padStart(2,"0");
 document.querySelector("#emptyState").classList.toggle("hidden",filtered.length!==0);
 grid.querySelectorAll(".equipment-card").forEach(card=>card.addEventListener("click",()=>openEquipment(card.dataset.id)));
}
function setFilter(filter){
 activeFilter=filter;
 document.querySelectorAll(".filter-chip").forEach(btn=>btn.classList.toggle("active",btn.dataset.filter===filter));
 renderEquipment();
}
document.querySelector("#filterList").addEventListener("click",e=>{const button=e.target.closest("[data-filter]");if(button)setFilter(button.dataset.filter);});
searchInput.addEventListener("input",renderEquipment);
document.querySelector("#languageToggle").addEventListener("click",()=>{language=language==="en"?"ta":"en";renderText();});
document.querySelector("#signInButton").addEventListener("click",()=>{
 toast.textContent=language==="en"?"Google sign-in will be connected in the next development step.":"Google உள்நுழைவு அடுத்த development கட்டத்தில் இணைக்கப்படும்.";
 toast.classList.remove("hidden");
 window.setTimeout(()=>toast.classList.add("hidden"),3200);
});
document.querySelector("#menuToggle").addEventListener("click",()=>document.querySelector(".desktop-nav").classList.toggle("open"));
document.querySelectorAll(".desktop-nav a").forEach(a=>a.addEventListener("click",()=>document.querySelector(".desktop-nav").classList.remove("open")));
document.querySelector("#modalClose").addEventListener("click",closeModal);
modal.addEventListener("click",e=>{if(e.target===modal)closeModal();});
document.addEventListener("keydown",e=>{if(e.key==="Escape")closeModal();});
document.querySelector("#resetView").addEventListener("click",()=>{if(sceneBundle){sceneBundle.controls.reset();sceneBundle.camera.position.set(4,3,5);sceneBundle.controls.update();}});

function openEquipment(id){
 selectedEquipment=equipment.find(item=>item.id===id)||equipment[0];
 activeTab="principle";
 modal.classList.remove("hidden");
 document.body.style.overflow="hidden";
 renderModalContent();
 requestAnimationFrame(()=>create3DViewer(selectedEquipment));
}
function closeModal(){
 modal.classList.add("hidden");document.body.style.overflow="";
 if(sceneBundle){sceneBundle.dispose();sceneBundle=null;}
 document.querySelector("#threeViewer").innerHTML='<div class="viewer-fallback"><span>◈</span><small>3D model preview</small></div>';
}
function renderModalContent(){
 const item=selectedEquipment;
 document.querySelector("#modalCategory").textContent=item.category.toUpperCase();
 document.querySelector("#modalTitle").textContent=language==="en"?item.name:item.ta;
 document.querySelector("#modalDescription").textContent=language==="en"?item.desc:item.taDesc;
 document.querySelectorAll(".detail-tab").forEach(btn=>btn.classList.toggle("active",btn.dataset.tab===activeTab));
 const contentKey=activeTab==="principle"?(language==="en"?item.principle:item.taPrinciple):activeTab==="parts"?(language==="en"?item.parts:item.taParts):(language==="en"?item.applications:item.taApplications);
 document.querySelector("#tabContent").innerHTML=Array.isArray(contentKey)?'<ul>'+contentKey.map(x=>'<li>'+escapeHtml(x)+'</li>').join("")+'</ul>':'<p>'+escapeHtml(contentKey)+'</p>';
 document.querySelectorAll(".detail-tab").forEach(btn=>btn.onclick=()=>{activeTab=btn.dataset.tab;renderModalContent();});
}
function escapeHtml(value){return String(value).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));}

function create3DViewer(item){
 const container=document.querySelector("#threeViewer");
 if(!container||modal.classList.contains("hidden"))return;
 if(sceneBundle){sceneBundle.dispose();sceneBundle=null;}
 container.innerHTML="";
 const scene=new THREE.Scene();scene.background=new THREE.Color("#0a2638");
 const camera=new THREE.PerspectiveCamera(35,container.clientWidth/container.clientHeight,.1,100);
 camera.position.set(4,3,5);
 const renderer=new THREE.WebGLRenderer({antialias:true,alpha:false});
 renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.7));
 renderer.setSize(container.clientWidth,container.clientHeight);
 renderer.outputColorSpace=THREE.SRGBColorSpace;
 renderer.toneMapping=THREE.ACESFilmicToneMapping;
 renderer.toneMappingExposure=1.25;
 container.appendChild(renderer.domElement);
 const controls=new OrbitControls(camera,renderer.domElement);
 controls.enableDamping=true;controls.dampingFactor=.06;controls.minDistance=2.4;controls.maxDistance=9;controls.target.set(0,1,0);
 scene.add(new THREE.HemisphereLight(0xbceeff,0x173346,2.0));
 const key=new THREE.DirectionalLight(0xffffff,3.2);key.position.set(4,7,5);scene.add(key);
 const rim=new THREE.PointLight(0x66e8d0,30,15);rim.position.set(-3,3,-3);scene.add(rim);
 const group=new THREE.Group();scene.add(group);
 const metal=new THREE.MeshStandardMaterial({color:0x9db8c2,metalness:.78,roughness:.25});
 const white=new THREE.MeshStandardMaterial({color:0xd9e9ec,metalness:.35,roughness:.32});
 const dark=new THREE.MeshStandardMaterial({color:0x17394a,metalness:.55,roughness:.3});
 const mint=new THREE.MeshStandardMaterial({color:0x56cbb6,metalness:.35,roughness:.28});
 const glass=new THREE.MeshPhysicalMaterial({color:0x8bdce2,metalness:.05,roughness:.08,transparent:true,opacity:.32,transmission:.35});
 const add=(geometry,material,x,y,z,rx=0,ry=0,rz=0)=>{const mesh=new THREE.Mesh(geometry,material);mesh.position.set(x,y,z);mesh.rotation.set(rx,ry,rz);group.add(mesh);return mesh;};
 const box=(w,h,d,mat,x,y,z,rx=0,ry=0,rz=0)=>add(new THREE.BoxGeometry(w,h,d),mat,x,y,z,rx,ry,rz);
 const cyl=(rt,rb,h,mat,x,y,z,segments=32)=>add(new THREE.CylinderGeometry(rt,rb,h,segments),mat,x,y,z);
 const torus=(r,t,mat,x,y,z,rx=Math.PI/2)=>add(new THREE.TorusGeometry(r,t,10,48),mat,x,y,z,rx);
 const sphere=(r,mat,x,y,z)=>add(new THREE.SphereGeometry(r,24,16),mat,x,y,z);
 const floor=new THREE.Mesh(new THREE.CircleGeometry(2.8,64),new THREE.MeshStandardMaterial({color:0x0d3141,roughness:.85}));floor.rotation.x=-Math.PI/2;floor.position.y=-.03;scene.add(floor);
 // Stylised educational equipment forms: representative shapes, not manufacturer-accurate models.
 switch(item.id){
 case "centrifuge":
  box(2.15,.32,1.65,white,0,.25,0);box(1.8,.12,1.35,dark,0,.48,0);
  const lid=add(new THREE.CylinderGeometry(.78,.78,.16,48,1,true),metal,0,.78,0,0,0,0);lid.scale.set(1,.3,1);
  cyl(.58,.58,.1,mint,0,.92,0);for(let i=0;i<8;i++){const a=i*Math.PI/4;box(.18,.55,.12,metal,Math.cos(a)*.42,1.18,Math.sin(a)*.42,0,-a,0);}
  cyl(.18,.18,.16,dark,0,1.55,0);box(.52,.28,.08,dark,.65,.48,.84);box(.34,.12,.02,mint,.65,.53,.89);
  break;
 case "vortex":
  cyl(.78,.68,.42,dark,0,.35,0);cyl(.55,.55,.12,mint,0,.62,0);cyl(.3,.3,.12,metal,0,.74,0);cyl(.22,.22,.08,dark,0,.84,0);
  cyl(.12,.12,.95,glass,0,1.3,0);cyl(.13,.13,.1,mint,0,1.78,0);box(.2,.1,.06,white,.42,.35,.57);
  break;
 case "incubator":
  box(1.65,2.1,1.25,white,0,1.05,0);box(1.25,1.62,.08,glass,0,1.12,.66);box(1.35,.08,1.08,metal,0,.35,0);box(1.35,.08,1.08,metal,0,.92,0);box(1.35,.08,1.08,metal,0,1.48,0);
  box(.35,.28,.05,dark,.58,1.88,.65);box(.23,.1,.02,mint,.58,1.9,.69);
  break;
 case "stirrer":
  box(1.65,.25,1.35,dark,0,.35,0);box(1.45,.1,1.15,white,0,.52,0);cyl(.48,.48,.08,glass,0,.62,0);
  cyl(.4,.4,.72,glass,0,1.0,0);torus(.4,.025,mint,0,1.36,0);box(.28,.18,.06,dark,.55,.37,.69);box(.16,.07,.02,mint,.55,.39,.73);
  box(.36,.035,.08,mint,0,.7,0);
  break;
 case "fermenter":
  cyl(.68,.68,1.9,glass,0,1.05,0);cyl(.72,.72,.13,metal,0,2.03,0);cyl(.72,.72,.12,metal,0,.08,0);
  cyl(.09,.09,1.75,metal,0,1.0,0);for(let y of [.62,1.02,1.42]){box(.75,.07,.12,mint,0,y,0);box(.12,.07,.75,mint,0,y,0);}
  cyl(.09,.09,.45,dark,0,2.3,0);cyl(.22,.22,.15,metal,0,2.57,0);
  for(let i=0;i<5;i++){const a=i*1.25;const p=add(new THREE.CylinderGeometry(.025,.025,.55,12),mint,Math.cos(a)*.52,1.15,Math.sin(a)*.52);p.rotation.z=.12;}
  cyl(.035,.035,.65,mint,-.35,1.4,0);cyl(.035,.035,.55,mint,.36,1.55,0);
  break;
 case "autoclave":
  cyl(.85,.85,1.7,metal,0,1.0,0);cyl(.78,.78,.08,dark,0,1.87,0);torus(.72,.06,mint,0,1.84,0);
  cyl(.72,.72,.08,white,0,.13,0);box(.45,.55,.1,dark,.72,1.25,.2);box(.3,.12,.03,mint,.72,1.42,.26);
  for(let i=0;i<3;i++)cyl(.06,.06,.18,dark,-.3+i*.3,2.0,0);
  break;
 case "spectro":
  box(1.75,1.05,1.15,white,0,.55,0);box(.7,.48,.06,dark,.35,.95,.59);box(.5,.25,.02,mint,.35,.98,.63);
  box(.32,.18,.18,dark,-.48,.95,.55);cyl(.1,.1,.2,metal,-.48,.72,.55);
  box(.18,.45,.18,metal,.68,.42,.2);box(.08,.22,.08,mint,.68,.75,.2);
  break;
 case "microscope":
  box(1.15,.18,1.1,dark,0,.18,0);box(.72,.13,.7,metal,0,.35,0);cyl(.12,.12,.9,metal,-.18,1.0,0,20).rotation.z=-.28;
  cyl(.22,.16,.35,dark,-.32,1.42,.03,24).rotation.z=-.28;
  for(let i=0;i<3;i++)cyl(.055,.055,.28,metal,-.46+i*.13,1.56,.03,16).rotation.z=-.25;
  box(.18,1.0,.18,white,.42,.82,0,0,0,-.12);box(.8,.12,.72,dark,.02,.65,0);
  cyl(.42,.42,.08,mint,0,.04,0);
  break;
 case "laminar":
  box(2.0,1.85,1.25,white,0,.95,0);box(1.72,1.15,.06,glass,0,1.2,.65);box(1.78,.1,.12,mint,0,.48,.65);
  box(1.72,.13,.1,dark,0,1.87,.64);for(let i=0;i<7;i++)box(.035,.65,.035,metal,-.72+i*.24,1.22,.6);
  box(.42,.22,.05,dark,.62,1.98,.65);
  break;
 case "rotavap":
  box(1.8,.22,1.25,dark,0,.2,0);cyl(.52,.52,.12,metal,0,.36,0);cyl(.12,.12,.9,metal,-.2,.82,0,24).rotation.z=-.55;
  sphere(.32,glass,-.5,1.2,0);cyl(.14,.14,.65,glass,.35,1.55,0,24).rotation.z=.5;
  cyl(.23,.23,.85,glass,.58,1.35,0,24);torus(.24,.025,mint,.58,1.75,0);
  cyl(.28,.28,.18,metal,.58,.82,0);box(.5,.55,.12,dark,.8,.45,.25);
  break;
 }
 if(!["centrifuge","vortex","incubator","stirrer","fermenter","autoclave","spectro","microscope","laminar","rotavap"].includes(item.id)){
  if(item.id==="petri"||item.id==="colony"){cyl(.72,.72,.12,glass,0,.35,0,48);cyl(.68,.68,.025,mint,0,.43,0,48);torus(.72,.035,white,0,.42,0);}
  else if(item.id==="testtube"||item.id==="micropipette"){cyl(.16,.16,1.55,glass,0,1.0,0,24);cyl(.16,.16,.08,mint,0,1.8,0,24);}
  else if(item.id==="beaker"){cyl(.58,.48,1.1,glass,0,.75,0,40);torus(.57,.035,metal,0,1.3,0);box(.2,.12,.35,glass,.48,1.22,0);}
  else if(item.id==="fridge"||item.id==="balance"||item.id==="phmeter"){box(1.35,1.8,1.0,white,0,.95,0);box(.95,1.2,.05,glass,0,1.0,.53);box(.28,.18,.05,mint,.48,1.8,.55);}
  else {box(1.55,.35,1.2,dark,0,.3,0);box(1.2,.9,.9,white,0,.9,0);cyl(.38,.38,.12,mint,0,1.42,0);}
 }
 const gridHelper=new THREE.GridHelper(6,16,0x286071,0x173c4b);gridHelper.position.y=-.025;scene.add(gridHelper);
 let frame=0,disposed=false;
 const resize=()=>{if(disposed)return;const w=container.clientWidth,h=container.clientHeight;if(!w||!h)return;camera.aspect=w/h;camera.updateProjectionMatrix();renderer.setSize(w,h);};
 const observer=new ResizeObserver(resize);observer.observe(container);
 const animate=()=>{if(disposed)return;frame=requestAnimationFrame(animate);controls.update();renderer.render(scene,camera);};
 animate();
 sceneBundle={camera,controls,dispose:()=>{disposed=true;cancelAnimationFrame(frame);observer.disconnect();controls.dispose();renderer.dispose();scene.traverse(obj=>{if(obj.geometry)obj.geometry.dispose();if(obj.material){if(Array.isArray(obj.material))obj.material.forEach(m=>m.dispose());else obj.material.dispose();}});}};
}
renderText();
