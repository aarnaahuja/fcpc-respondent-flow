// All on-screen text, English + Khmer.
// Each entry: [english, khmer, source]
//   S = Khmer copied word-for-word from fcpcam.org/km/ (checked automatically by tools/check-site-text.mjs)
//   A = Khmer built from official fcpcam.org/km/ wording plus a few connecting words
//   T = Khmer translated for this demo (please have a Khmer speaker review)
// {name} {fi} {amount} {mask} {n} are filled in by the app.

export const NAME = ["Sokha", "សុខា", "T"];
export const FI = ["your financial institution", "គ្រឹះស្ថានហិរញ្ញវត្ថុរបស់អ្នក", "A"];
export const FI_TITLE = ["Your Financial Institution", "គ្រឹះស្ថានហិរញ្ញវត្ថុរបស់អ្នក", "A"];
export const PHONE_DISPLAY = "(015) 365 222";
export const PHONE_TEL = "+85515365222";
export const CASE_ID = "FCPC-2026-0847";
export const AMOUNT_LOAN = 1200;
export const AMOUNT_OWED = 1540;

export const STR = {
  // ── shared ──
  "org.name": ["Financial Consumer Protection Center", "មជ្ឈមណ្ឌលការពារអ្នកប្រើប្រាស់សេវាហិរញ្ញវត្ថុ", "S"],
  "org.city": ["Phnom Penh, Cambodia", "រាជធានីភ្នំពេញ ប្រទេសកម្ពុជា", "S"],
  "common.back": ["Back", "ថយក្រោយ", "T"],
  "common.next": ["Next", "បន្ទាប់", "T"],
  "common.continue": ["Continue", "បន្ត", "T"],
  "common.help": ["Need help? Call", "ត្រូវការជំនួយ? សូមទូរសព្ទ", "T"],
  "common.close": ["Close", "បិទ", "T"],

  // ── notice message (SMS) ──
  "sms.sender": ["FCPC", "FCPC", "S"],
  "sms.senderSub": ["Registered Sender", "អ្នកផ្ញើដែលបានចុះបញ្ជី", "T"],
  "sms.p1": ["You have received a notice about your account ending ****5821 with {fi}.", "អ្នកបានទទួលការជូនដំណឹងអំពីគណនីរបស់អ្នកដែលបញ្ចប់ដោយ ****5821 នៅ{fi}។", "T"],
  "sms.p2": ["To view your notice and respond, tap:", "ដើម្បីមើលការជូនដំណឹង និងឆ្លើយតប សូមចុច៖", "T"],
  "sms.p3": ["For help call", "ត្រូវការជំនួយ សូមទូរសព្ទ", "T"],
  "sms.sig": ["— FCPC | Financial Consumer Protection Center", "— FCPC | មជ្ឈមណ្ឌលការពារអ្នកប្រើប្រាស់សេវាហិរញ្ញវត្ថុ", "A"],
  "sms.time": ["Today, 9:32 AM", "ថ្ងៃនេះ ម៉ោង 9:32 ព្រឹក", "T"],

  // ── language ──
  "lang.heading": ["Your Language", "ភាសារបស់អ្នក", "T"],

  // ── intro slides ──
  "intro.hello": ["Hello, {name}!", "សួស្តី {name}!", "T"],
  "intro.helloBody": ["You have received a notice about a matter with {fi}. FCPC is here to help you find a fair next step – step by step.", "អ្នកបានទទួលការជូនដំណឹងអំពីបញ្ហាមួយជាមួយ{fi}។ FCPC នៅទីនេះដើម្បីជួយអ្នករកជំហានបន្ទាប់ដែលយុត្តិធម៌ ម្តងមួយជំហានៗ។", "T"],
  "intro.helpTitle": ["How will FCPC help you?", "តើ FCPC នឹងជួយអ្នកយ៉ាងដូចម្តេច?", "T"],
  "intro.helpBody": ["FCPC provides clear information and helps consumers identify an appropriate next step when a financial-service concern remains unresolved.", "FCPC ផ្តល់ព័ត៌មានច្បាស់លាស់ និងជួយអ្នកប្រើប្រាស់ស្វែងរកវិធីសមស្រប ដើម្បីដោះស្រាយបញ្ហាពាក់ព័ន្ធនឹងសេវាហិរញ្ញវត្ថុ។", "S"],
  "intro.trustTitle": ["Fair. Independent. Human-centered.", "យុត្តិធម៌ ឯករាជ្យ យកមនុស្សជាស្នូល", "A"],
  "intro.trustValues": ["Fairness · Accessibility · Independence · Transparency · Human-centered", "យុត្តិធម៌ · ភាពងាយស្រួល · ឯករាជ្យភាព · តម្លាភាព · យកមនុស្សជាស្នូល", "S"],
  "intro.trustCard": ["Financial Consumer Protection Center (FCPC) is a local NGO that promotes financial literacy and consumer protection in the banking and financial institutions in Cambodia.", "មជ្ឈមណ្ឌលការពារអ្នកប្រើប្រាស់សេវាហិរញ្ញវត្ថុ ជាអង្គការមិនមែនរដ្ឋាភិបាលក្នុងស្រុកដែលត្រូវបានបង្កើតឡើង ដើម្បីលើកកម្ពស់ចំណេះដឹងផ្នែកហិរញ្ញវត្ថុ និងគាំទ្រកិច្ចការពារអ្នកប្រើប្រាស់សេវា និងផលិតផលរបស់គ្រឹះស្ថានហិរញ្ញវត្ថុ នៅក្នុងព្រះរាជាណាចក្រកម្ពុជា។", "S"],
  "intro.stepsTitle": ["What do you need to do?", "តើអ្នកត្រូវធ្វើអ្វីខ្លះ?", "T"],
  "intro.step1a": ["Log in to view your case", "ចូលគណនីដើម្បីមើលករណីរបស់អ្នក", "T"],
  "intro.step1b": ["See what the case is about", "មើលថាតើករណីនេះទាក់ទងនឹងអ្វី", "T"],
  "intro.step2a": ["Submit your response", "ដាក់ការឆ្លើយតបរបស់អ្នក", "T"],
  "intro.step2b": ["Tell us your side of the story", "ប្រាប់យើងពីមតិរបស់អ្នកអំពីរឿងនេះ", "T"],
  "intro.step3a": ["Attend your hearing", "ចូលរួមសវនាការរបស់អ្នក", "T"],
  "intro.step3b": ["If scheduled, you will be notified", "ប្រសិនបើមានការកំណត់ពេល អ្នកនឹងត្រូវបានជូនដំណឹង", "T"],
  "intro.next": ["Next →", "បន្ទាប់ →", "T"],

  // ── login ──
  "login.step": ["Step {n} of 3", "ជំហាន {n} នៃ 3", "T"],
  "login.title": ["Log in to view notice", "ចូលគណនីដើម្បីមើលការជូនដំណឹង", "T"],
  "login.sub": ["Enter the mobile number that the link was sent to.", "បញ្ចូលលេខទូរសព្ទដែលតំណត្រូវបានផ្ញើទៅ។", "T"],
  "login.label": ["Enter Mobile Number", "បញ្ចូលលេខទូរសព្ទ", "T"],
  "login.phoneError": ["Please enter a valid mobile number.", "សូមបញ្ចូលលេខទូរសព្ទឱ្យបានត្រឹមត្រូវ។", "T"],
  "otp.title": ["Enter OTP", "បញ្ចូលលេខកូដ OTP", "T"],
  "otp.sent": ["We have sent a 6-digit code to {mask}. It will expire in 10 minutes.", "យើងបានផ្ញើលេខកូដ 6 ខ្ទង់ទៅ {mask}។ លេខកូដនឹងផុតកំណត់ក្នុងរយៈពេល 10 នាទី។", "T"],
  "otp.noCode": ["Did not get the code?", "មិនទាន់ទទួលបានលេខកូដ?", "T"],
  "otp.resend": ["Resend OTP", "ផ្ញើ OTP ម្តងទៀត", "T"],
  "otp.in": ["in {t}", "ក្នុងរយៈពេល {t}", "T"],
  "otp.alt": ["Get OTP on Telegram instead", "ទទួល OTP តាម Telegram ជំនួសវិញ", "T"],
  "otp.verify": ["Verify OTP", "ផ្ទៀងផ្ទាត់ OTP", "T"],
  "otp.error": ["Please enter the 6-digit code.", "សូមបញ្ចូលលេខកូដ 6 ខ្ទង់។", "T"],
  "terms.title": ["Terms of Use", "លក្ខខណ្ឌប្រើប្រាស់", "T"],
  "terms.p1a": ["These terms govern your use of this FCPC platform. They do not constitute acceptance of any claim against you. ", "លក្ខខណ្ឌទាំងនេះគ្រប់គ្រងការប្រើប្រាស់វេទិកា FCPC នេះរបស់អ្នក។ លក្ខខណ្ឌទាំងនេះមិនមែនជាការទទួលយកការទាមទារណាមួយប្រឆាំងនឹងអ្នកឡើយ។ ", "T"],
  "terms.p1b": ["You retain the full right to raise objections and share your side of the matter.", "អ្នកនៅតែរក្សាសិទ្ធិពេញលេញក្នុងការលើកឡើងការជំទាស់ និងចែករំលែកមតិរបស់អ្នកអំពីបញ្ហានេះ។", "T"],
  "terms.p2": ["This website (Website), the online portal (Portal), and access to any online resolution services (Services) made available to you (You or User) by the Financial Consumer Protection Center (FCPC) are subject to these terms of use (ToU) and the Privacy Notice (PN) published on the FCPC website.", "គេហទំព័រនេះ (គេហទំព័រ) វិបផតថលអនឡាញ (វិបផតថល) និងការចូលប្រើសេវាដោះស្រាយអនឡាញណាមួយ (សេវា) ដែលមជ្ឈមណ្ឌលការពារអ្នកប្រើប្រាស់សេវាហិរញ្ញវត្ថុ (FCPC) ផ្តល់ជូនអ្នក (អ្នក ឬអ្នកប្រើប្រាស់) ស្ថិតក្រោមលក្ខខណ្ឌប្រើប្រាស់ទាំងនេះ (លក្ខខណ្ឌ) និងសេចក្តីជូនដំណឹងអំពីឯកជនភាព (សេចក្តីជូនដំណឹង) ដែលបានផ្សព្វផ្សាយនៅលើគេហទំព័រ FCPC។", "T"],
  "terms.p3": ["By using the Website, the Portal or the Services, You acknowledge that You have read, understood and agree to be bound by these ToU and the PN, and any future amendments as published from time to time on the Website.", "តាមរយៈការប្រើប្រាស់គេហទំព័រ វិបផតថល ឬសេវា អ្នកទទួលស្គាល់ថាអ្នកបានអាន យល់ និងយល់ព្រមចុះកិច្ចសន្យាតាមលក្ខខណ្ឌទាំងនេះ និងសេចក្តីជូនដំណឹងអំពីឯកជនភាព ព្រមទាំងការកែប្រែនាពេលអនាគតដែលបានផ្សព្វផ្សាយនៅលើគេហទំព័រពីពេលមួយទៅពេលមួយ។", "T"],
  "terms.agree1": ["I agree to FCPC's ", "ខ្ញុំយល់ព្រមតាម ", "T"],
  "terms.agreeTos": ["Terms of Service", "លក្ខខណ្ឌសេវាកម្ម", "T"],
  "terms.agreeAnd": [", and ", " និង ", "T"],
  "terms.agreePp": ["Privacy Notice", "សេចក្តីជូនដំណឹងអំពីឯកជនភាព", "S"],
  "terms.error": ["Accept the Terms of Service and Privacy Notice to continue.", "សូមទទួលយកលក្ខខណ្ឌសេវាកម្ម និងសេចក្តីជូនដំណឹងអំពីឯកជនភាព ដើម្បីបន្ត។", "T"],
  "terms.accept": ["Accept & Continue", "ទទួលយក និងបន្ត", "T"],

  // ── onboarding story ──
  "ob.greeting1": ["Hi {name},", "សួស្តី {name},", "T"],
  "ob.greeting2": ["let us walk you through what is happening.", "សូមឱ្យយើងពន្យល់អ្នកអំពីអ្វីដែលកំពុងកើតឡើង។", "T"],
  "ob.caseLine": ["You took a loan of amount {amount} from {fi}.", "អ្នកបានខ្ចីប្រាក់ចំនួន {amount} ពី{fi}។", "T"],
  "ob.caseAmount": ["Due to non-payment and applicable interest, you currently owe {fi} {amount}.", "ដោយសារមិនបានបង់ប្រាក់ និងការប្រាក់ដែលត្រូវបង់ បច្ចុប្បន្នអ្នកជំពាក់{fi}ចំនួន {amount}។", "T"],
  "ob.invite1": ["Your financial institution has invited you to work towards a resolution of this issue ", "គ្រឹះស្ថានហិរញ្ញវត្ថុរបស់អ្នកបានអញ្ជើញអ្នកឱ្យស្វែងរកដំណោះស្រាយចំពោះបញ្ហានេះ ", "T"],
  "ob.invite2": ["with FCPC's help", "ដោយមានជំនួយពី FCPC", "T"],
  "ob.invite3": [".", "។", "T"],
  "ob.empathy1": ["At FCPC, we understand that sometimes things don't go as planned. Some payments were missed, leading to the current matter. And that is what ", "នៅ FCPC យើងយល់ថាពេលខ្លះរឿងរ៉ាវមិនដំណើរការដូចការគ្រោងទុកទេ។ ការបង់ប្រាក់មួយចំនួនត្រូវបានខកខាន ដែលនាំឱ្យមានបញ្ហានាពេលបច្ចុប្បន្ន។ ហើយនោះហើយជាអ្វីដែល ", "T"],
  "ob.empathy2": ["we are here to help you", "យើងនៅទីនេះដើម្បីជួយអ្នក", "T"],
  "ob.empathy3": [" with.", "។", "T"],
  "ob.decision": ["What would you like to do?", "តើអ្នកចង់ធ្វើដូចម្តេច?", "T"],
  "ob.opt0": ["See recommended options", "មើលជម្រើសដែលបានណែនាំ", "T"],
  "ob.opt1": ["Tell us your side", "ប្រាប់យើងពីមតិរបស់អ្នក", "T"],
  "ob.opt2": ["Decline participation", "បដិសេធមិនចូលរួម", "T"],
  "ob.recoHeading": ["Recommended options", "ជម្រើសដែលបានណែនាំ", "T"],
  "ob.planFull": ["Pay the full amount ({amount})", "បង់ប្រាក់ទាំងអស់ ({amount})", "T"],
  "ob.planMonths": ["Pay {amount} a month for {months} months", "បង់ {amount} ក្នុងមួយខែ រយៈពេល {months} ខែ", "T"],
  "ob.planOther": ["Discuss other options with FCPC", "ពិភាក្សាអំពីជម្រើសផ្សេងទៀតជាមួយ FCPC", "T"],
  "ob.stmtHeading": ["Tell us your side", "ប្រាប់យើងពីមតិរបស់អ្នក", "T"],
  "ob.stmtPlaceholder": ["Type your side of the story here...", "វាយមតិរបស់អ្នកនៅទីនេះ...", "T"],
  "ob.chars": ["characters", "តួអក្សរ", "T"],
  "ob.declineWarn1": ["You can choose not to take part. ", "អ្នកអាចជ្រើសរើសមិនចូលរួម។ ", "T"],
  "ob.declineWarn2": ["Your financial institution will be told of your decision", "គ្រឹះស្ថានហិរញ្ញវត្ថុរបស់អ្នកនឹងត្រូវបានជូនដំណឹងអំពីការសម្រេចចិត្តរបស់អ្នក", "T"],
  "ob.declineWarn3": [". If you change your mind, you can call FCPC on {phone}.", "។ ប្រសិនបើអ្នកប្តូរចិត្ត អ្នកអាចទូរសព្ទទៅ FCPC តាមលេខ {phone}។", "T"],
  "ob.submit": ["Submit", "ដាក់ស្នើ", "T"],
  "ob.confirm": ["Confirm", "បញ្ជាក់", "T"],
  "ob.goBack": ["Go back", "ត្រឡប់ក្រោយ", "T"],
  "done.settleH": ["Got it, you are all set!", "យល់ព្រម អ្នកបានរួចរាល់ហើយ!", "T"],
  "done.settleB": ["Let's work towards reaching a resolution. Your preference has been recorded and FCPC will be in touch shortly.", "ចូរយើងខិតខំស្វែងរកដំណោះស្រាយ។ ជម្រើសរបស់អ្នកត្រូវបានកត់ត្រា ហើយ FCPC នឹងទាក់ទងអ្នកក្នុងពេលឆាប់ៗ។", "T"],
  "done.stmtH": ["Statement submitted", "បានដាក់ស្នើមតិរបស់អ្នក", "T"],
  "done.stmtB": ["Got it, thank you! You can view the details of your case here.", "យល់ហើយ អរគុណ! អ្នកអាចមើលព័ត៌មានលម្អិតនៃករណីរបស់អ្នកនៅទីនេះ។", "T"],
  "done.declineH": ["You have declined to participate.", "អ្នកបានបដិសេធមិនចូលរួម។", "T"],
  "done.declineB": ["{Fi} has been notified. If you change your mind, call FCPC on {phone}.", "{Fi}ត្រូវបានជូនដំណឹងរួចហើយ។ ប្រសិនបើអ្នកប្តូរចិត្ត សូមទូរសព្ទទៅ FCPC តាមលេខ {phone}។", "T"],
  "done.viewCase": ["View My Case", "មើលករណីរបស់ខ្ញុំ", "T"],
  "done.viewDetails": ["View Case Details", "មើលព័ត៌មានលម្អិតនៃករណី", "T"],

  // ── home / updates ──
  "home.label": ["MY CASES", "ករណីរបស់ខ្ញុំ", "T"],
  "home.title": ["{fi} v. {name}", "{fi} ទល់នឹង {name}", "T"],
  "home.caseId": ["Case ID: {id}", "លេខករណី៖ {id}", "T"],
  "home.open": ["Open Case", "បើកករណី", "T"],
  "home.read": ["Read Notice", "អានការជូនដំណឹង", "T"],
  "home.toast": ["This is where the sample flow ends. Case details are not part of this demo.", "នេះជាចុងបញ្ចប់នៃលំហូរគំរូ។ ព័ត៌មានលម្អិតនៃករណីមិនមែនជាផ្នែកនៃការបង្ហាញនេះទេ។", "T"],
  "nav.cases": ["My Cases", "ករណីរបស់ខ្ញុំ", "T"],
  "nav.messages": ["Messages", "សារ", "T"],
  "nav.updates": ["Updates", "បច្ចុប្បន្នភាព", "T"],
  "nav.help": ["Help", "ជំនួយ", "T"],
  "upd.heading": ["Updates", "បច្ចុប្បន្នភាព", "T"],
  "upd.fAll": ["All", "ទាំងអស់", "T"],
  "upd.fCases": ["Cases", "ករណី", "T"],
  "upd.fMsgs": ["Messages", "សារ", "T"],
  "upd.meta": ["FCPC Case Update", "បច្ចុប្បន្នភាពករណី FCPC", "T"],
  "upd.settleTitle": ["{name} has chosen to settle.", "{name} បានជ្រើសរើសដើម្បីដោះស្រាយ។", "T"],
  "upd.settleBody": ["Selected: {label}. FCPC has recorded your preference and will be in touch shortly.", "បានជ្រើសរើស៖ {label}។ FCPC បានកត់ត្រាជម្រើសរបស់អ្នក ហើយនឹងទាក់ទងអ្នកក្នុងពេលឆាប់ៗ។", "T"],
  "upd.settleTag": ["Preference recorded", "ជម្រើសត្រូវបានកត់ត្រា", "T"],
  "upd.stmtTitle": ["{name} shared their side.", "{name} បានចែករំលែកមតិរបស់ខ្លួន។", "T"],
  "upd.stmtEmpty": ["(No message provided.)", "(មិនមានសារទេ។)", "T"],
  "upd.stmtTag": ["Statement submitted", "បានដាក់ស្នើមតិ", "T"],
  "upd.declineTitle": ["{name} has declined to participate.", "{name} បានបដិសេធមិនចូលរួម។", "T"],
  "upd.declineBody": ["{Fi} has been notified.", "{Fi}ត្រូវបានជូនដំណឹងរួចហើយ។", "T"],
  "upd.declineTag": ["Declined", "បានបដិសេធ", "T"],
  "upd.viewCase": ["View Case", "មើលករណី", "T"],
  "msgs.empty": ["No messages yet.", "មិនទាន់មានសារទេ។", "T"],
  "helpSheet.title": ["Need help?", "ត្រូវការជំនួយ?", "T"],
  "helpSheet.phone": ["Telephone", "លេខទូរសព្ទ", "S"],
  "helpSheet.email": ["Email", "អ៊ីមែល", "S"],
  "helpSheet.address": ["6th Floor, Building #22, Street 242&107, Sangkat Boeung Prolit, Khan 7 Makara, Phnom Penh, Cambodia", "ជាន់ទី៦ អគារលេខ២២ ផ្លូវ ២៤២កែងL១០៧ សង្កាត់បឹងព្រលិត ខណ្ឌ៧មករា រាជធានីភ្នំពេញ ប្រទេសកម្ពុជា", "S"],
  "helpSheet.safety": ["Never share passwords, PINs or OTPs.", "កុំចែករំលែកពាក្យសម្ងាត់ PIN ឬ OTP។", "A"],
};

export const MONTHS = {
  en: ["January","February","March","April","May","June","July","August","September","October","November","December"],
  km: ["មករា","កុម្ភៈ","មីនា","មេសា","ឧសភា","មិថុនា","កក្កដា","សីហា","កញ្ញា","តុលា","វិច្ឆិកា","ធ្នូ"],
};
export const AM_PM = { en: ["am", "pm"], km: ["ព្រឹក", "ល្ងាច"] };
