import React, { useEffect } from 'react';
import WOW from 'wowjs';
import $ from 'jquery';
import HeaderSection from '../../componants/Header-Section';
import termsImage from '../../images/About/terms.jpg';


export default function Terms() {

    useEffect(() => {
        $('html , body').animate({ scrollTop: 0 }, 200);
    }, []);

    useEffect(() => {
        new WOW.WOW({
            live: false
        }).init();
    }, []);


    const accordionItems = [
        {
            id: 1,
            title: 'التعريفـات',
            titleEn: 'Definitions',
            bodyList: [
                `"المصنع" يُشير إلى شغف الإبداع للنجارة ويُشار إليه أيضًا بـ "نحن" أو "لنا"`,
                `"العميل" يُشير إلى الشخص الطبيعي أو الاعتباري الذي يقوم بشراء المنتجات أو الاستفادة من الخدمات المقدمة`,
                `"المنتجات" تشير إلى الأثاث والديكورات الخشبية المصنعة من قبل شغف الإبداع للنجارة`,
                `"الضمان" يعني التعهد بتصليح أو استبدال أي منتج معيب بناءً على شروط وأحكام هذا الضمان`,
            ],
            bodyListEn: [
                `The term "Factory" refers to Shaqaf Al Ebdaa Carpentry, hereinafter referred to as "We" or "Us"`,
                `The term "Customer" refers to the natural or legal person who purchases products or benefits from the services provided`,
                `The term "Products" refers to the furniture and wooden decorations manufactured by Shaqaf Al Ebdaa Carpentry`,
                `The term "Warranty" means the commitment to repair or replace any defective product under the terms and conditions of this warranty`,
            ]
        },
        {
            id: 2,
            title: 'قبول الشروط',
            titleEn: 'Acceptance of Terms',
            bodyList: [
                `عند إجراء أي طلب أو شراء من المصنع، يوافق العميل على الالتزام بهذه الشروط والأحكام`,
                `أي تعديلات على هذه الشروط والأحكام ستكون سارية فور نشرها على الموقع الإلكتروني`,
            ],
            bodyListEn: [
                `By placing any order or making a purchase from the Factory, the Customer agrees to be bound by these terms and conditions`,
                `Any amendments to these terms and conditions will be effective immediately upon being posted on the website`,
            ]
        },
        {
            id: 3,
            title: 'جودة التصنيع',
            titleEn: 'Product Quality',
            bodyList: [
                `يتم اختبار جميع المنتجات للتأكد من استيفائها لمعايير الجودة والسلامة`,
                `نضمن أن جميع المنتجات التي يتم تسليمها خالية من العيوب الناتجة عن التصنيع لمدة 12 شهرًا`,
                `نحن لا نتحمل المسؤولية عن أي تغييرات طبيعية في الخشب مع مرور الوقت، مثل التشقق أو التغيرات الطفيفة في اللون`,
            ],
            bodyListEn: [
                `All products are tested to ensure they meet quality and safety standards`,
                `We guarantee that all products delivered will be free from manufacturing defects for a period of 12 months`,
                `We are not responsible for any natural changes in the wood over time, such as cracking or slight color changes`,
            ]
        },
        {
            id: 4,
            title: 'الضمان',
            titleEn: 'Warranty',
            bodyList: [
                `نقدم ضمانًا على جميع منتجاتنا لمدة 12 شهرًا`,
                `الضمان يشمل العيوب الناتجة عن التصنيع أو المواد المستخدمة، ولا يشمل سوء الاستخدام`,
                `الأضرار الناتجة عن العوامل البيئية مثل التعرض للحرارة الزائدة أو الرطوبة الشديدة ليست مشمولة بالضمان`,
                `في حال ظهور عيوب خلال فترة الضمان، سنقوم بإصلاح أو استبدال المنتج مجانًا`,
            ],
            bodyListEn: [
                `We provide a 12-month warranty on all our products`,
                `The warranty covers manufacturing defects or material defects and does not cover misuse`,
                `Damages caused by environmental factors, such as excessive heat or extreme humidity, are not covered under the warranty`,
                `In the event of defects arising during the warranty period, we will repair or replace the product free of charge`,
            ]
        },
        {
            id: 5,
            title: 'استخدام المنتجات',
            titleEn: 'Use of Products',
            bodyList: [
                `يُطلب من العملاء استخدام المنتجات بعناية وفي الظروف المناسبة`,
                `أي استخدام غير صحيح للمنتجات، مثل التحميل الزائد أو التخزين في بيئات غير مناسبة، يؤدي إلى إلغاء الضمان`,
                `جميع المنتجات مصممة للاستخدام الداخلي ما لم يُذكر غير ذلك`,
            ],
            bodyListEn: [
                `Customers are required to use the products with care and under appropriate conditions`,
                `Any improper use of the products, such as overloading or storing in unsuitable environments, will void the warranty`,
                `All products are designed for indoor use unless otherwise specified`,
            ]
        },
        {
            id: 6,
            title: 'الإستخدام غير الصحيح',
            titleEn: 'Improper Use',
            bodyList: [
                `إذا حدث أي ضرر للمنتجات بسبب سوء استخدام العميل أو عدم الالتزام بالتعليمات، فإن المصنع غير مسؤول عن الإصلاح أو الاستبدال`,
                `لا يتم تقديم أي ضمان على الأضرار الناتجة عن الاستخدام العنيف أو التعديلات غير المصرح بها`,
                `يُنصح العملاء باتباع تعليمات الصيانة المُقدمة مع المنتجات لتجنب أي ضرر`,
            ],
            bodyListEn: [
                `If any damage occurs to the products due to misuse by the customer or failure to adhere to instructions, the Factory will not be responsible for repairs or replacements`,
                `No warranty is provided for damages resulting from violent use or unauthorized modifications`,
                `Customers are advised to follow the maintenance instructions provided with the products to avoid any damage`,
            ]
        },
        {
            id: 7,
            title: 'حظر التصوير والتشهير',
            titleEn: 'Prohibition of Photography and Defamation',
            bodyList: [
                `يمنع منعًا باتًا تصوير منتجاتنا أو نشر أي محتوى يتعلق بها عبر وسائل التواصل الاجتماعي بأي حال من الأحوال دون الحصول على موافقة كتابية مسبقة من الشركة. أي استخدام غير مصرح به للصور أو المعلومات قد يعرض العميل للمسؤولية القانونية`,
            ],
            bodyListEn: [
                `It is strictly prohibited to photograph our products or publish any related content via social media under any circumstances without prior written consent from the company. Any unauthorized use of photos or information may expose the customer to legal liability`,
            ]
        },
        {
            id: 8,
            title: 'التركيب والصيانة',
            titleEn: 'Assembly and Maintenance',
            bodyList: [
                `نقدم خدمات التركيب بناءً على الاتفاق مع العميل`,
                `يتعين على العميل توفير بيئة ملائمة للتركيب والتأكد من توافر المساحة المطلوبة`,
                `أي مشاكل تنشأ عن سوء التركيب الناتج عن طرف ثالث غير المصنع ليست من مسؤوليتنا`,
                `يُنصح العملاء بتنظيف المنتجات بانتظام وفقًا لتعليمات الصيانة المرفقة`,
            ],
            bodyListEn: [
                `We provide assembly services based on the agreement with the customer`,
                `The customer must provide a suitable environment for assembly and ensure that adequate space is available`,
                `Any issues arising from improper assembly by a third party not affiliated with the Factory are not our responsibility`,
                `Customers are advised to regularly clean the products in accordance with the attached maintenance instructions`,
            ]
        },
        {
            id: 9,
            title: 'الإصلاحات',
            titleEn: 'Repairs',
            bodyList: [
                `في حالة الحاجة إلى إصلاحات بسبب عيوب التصنيع، يُرجى التواصل معنا خلال فترة الضمان`,
                `أي إصلاحات مطلوبة خارج فترة الضمان أو نتيجة سوء استخدام ستخضع لرسوم إضافية`,
            ],
            bodyListEn: [
                `In the event repairs are needed due to manufacturing defects, please contact us during the warranty period`,
                `Any repairs required outside the warranty period or resulting from misuse will incur additional fees`,
            ]
        },
        {
            id: 10,
            title: 'المسؤولية',
            titleEn: 'Liability',
            bodyList: [
                `نحن غير مسؤولين عن أي أضرار غير مباشرة أو عرضية تنشأ عن استخدام المنتجات`,
                `لا نتحمل أي مسؤولية عن الأضرار الناجمة عن سوء الاستخدام، الإهمال، أو ظروف خارج نطاق سيطرتنا`,
            ],
            bodyListEn: [
                `We are not liable for any indirect or incidental damages arising from the use of the products`,
                `We do not assume any liability for damages resulting from misuse, negligence, or circumstances beyond our control`,
            ]
        },
        {
            id: 11,
            title: 'تسليم المنتجات',
            titleEn: 'Product Delivery',
            bodyList: [
                `يقدم المصنع خدمات التوصيل بناءً على الاتفاق مع العميل`,
                `يُرجى التأكد من صحة العنوان المقدم لضمان التسليم في الوقت المحدد`,
                `يتحمل العميل أي رسوم إضافية تتعلق بتوصيل المنتجات إلى أماكن بعيدة أو خارج المناطق المحددة`,
            ],
            bodyListEn: [
                `The Factory provides delivery services based on the agreement with the customer`,
                `Please ensure that the provided address is correct to guarantee timely delivery`,
                `The customer is responsible for any additional fees related to delivering products to remote or specified locations`,
            ]
        },
        {
            id: 12,
            title: 'سياسة الدفع',
            titleEn: 'Payment Policy',
            bodyList: [
                `تُقبل المدفوعات عبر الشيكات، التحويل البنكي أو النقد`,
                `يجب على العميل دفع المبلغ المُتفق عليه قبل بدء عملية التصنيع`,
                `في حالة التأخير في الدفع، يحتفظ المصنع بالحق في إيقاف العمل على الطلب أو إلغاء الطلب`,
            ],
            bodyListEn: [
                `Payments are accepted via checks, bank transfers, or cash`,
                `The customer must pay the agreed amount before the manufacturing process begins`,
                `In case of payment delays, the Factory reserves the right to halt the work or cancel the order`,
            ]
        },
        {
            id: 13,
            title: 'سياسة الإلغاء',
            titleEn: 'Cancellation Policy',
            bodyList: [
                `يمكن للعميل إلغاء الطلب خلال 24 ساعة من تقديمه`,
                `في حال تم بدء عملية التصنيع، لا يمكن إلغاء الطلب أو استرداد المبلغ`,
                `الطلبات الخاصة أو المخصصة وفقًا لمواصفات العميل لا يمكن إلغاؤها بعد بدء التصنيع`,
            ],
            bodyListEn: [
                `The customer may cancel the order within 24 hours of placing it`,
                `If the manufacturing process has already started, the order cannot be canceled, and the payment will not be refunded`,
                `Custom or personalized orders according to the customer's specifications cannot be canceled after the manufacturing process begins`,
            ]
        },
        {
            id: 14,
            title: ' سياسة الإرجاع',
            titleEn: 'Return Policy',
            bodyList: [
                `لا يتم قبول إرجاع المنتجات المُخصصة أو المصنوعة حسب طلب العميل إلا في حالة وجود عيب تصنيعي`,
                `في حالة اكتشاف عيوب في المنتجات، يمكن للعميل التواصل معنا خلال 7 أيام من الاستلام لطلب استبدال أو إصلاح`,
            ],
            bodyListEn: [
                `Returns of custom or made-to-order products are not accepted unless there is a manufacturing defect`,
                `If defects are discovered in the products, the customer may contact us within 7 days of receipt to request a replacement or repair`,
            ]
        },
        {
            id: 15,
            title: 'المنتجات',
            titleEn: 'Products',
            bodyList: [
                `جميع منتجاتنا مُصنَّعة باستخدام خشب معاد تدويره وفقًا لأعلى معايير الجودة`,
                `المنتجات مصنوعة يدويًا وقد تختلف في بعض الأحيان من حيث المظهر بسبب طبيعة الخشب المُعاد تدويره`,
                `ُيقر العميل بأن هذه الاختلافات هي جزء من الجمال الطبيعي للمنتجات المصنوعة من الخشب المُعاد تدويره`,
            ],
            bodyListEn: [
                `All our products are manufactured using recycled wood according to the highest quality standards`,
                `The products are handmade and may occasionally vary in appearance due to the nature of recycled wood`,
                `The customer acknowledges that these differences are part of the natural beauty of products made from recycled wood`,
            ]
        },
        {
            id: 16,
            title: 'إعادة تدوير الخشب والإسفنج',
            titleEn: 'Recycling of Wood and Foam',
            bodyList: [
                `نحن ملتزمون باستخدام مواد مستدامة وصديقة للبيئة. إلى جانب الخشب المُعاد تدويره، نؤكد أن الإسفنج المستخدم في تصنيع منتجاتنا هو أيضًا معاد تدويره`,
            ],
            bodyListEn: [
                `We are committed to using sustainable and environmentally friendly materials. In addition to recycled wood, we confirm that the foam used in our products is also recycled`,
            ]
        },
        {
            id: 17,
            title: 'الشحن الدولي',
            titleEn: 'International Shipping',
            bodyList: [
                `نحن نقدم خدمات الشحن الدولي بناءً على طلب العميل`,
                `العميل مسؤول عن أي رسوم جمركية أو ضرائب مرتبطة بالشحن الدولي`,
            ],
            bodyListEn: [
                `We offer international shipping services upon the customer's request`,
                `The customer is responsible for any customs fees or taxes associated with international shipping`,
            ]
        },
        {
            id: 18,
            title: 'التعديلات على المنتجات',
            titleEn: 'Product Modifications',
            bodyList: [
                `أي تعديل على المنتجات بعد استلامها يجب أن يتم بموافقة خطية من المصنع`,
                `أي تعديلات غير مصرح بها قد تؤدي إلى إلغاء الضمان`,
            ],
            bodyListEn: [
                `Any modification to the products after receipt must be authorized in writing by the Factory`,
                `Unauthorized modifications may result in the voiding of the warranty`,
            ]
        },
        {
            id: 19,
            title: 'سياسة الخصوصية',
            titleEn: 'Privacy Policy',
            bodyList: [
                `نحن نحترم خصوصية عملائنا ولا نقوم بمشاركة المعلومات الشخصية مع أطراف ثالثة دون موافقة العميل، باستثناء ما يقتضيه القانون`,
            ],
            bodyListEn: [
                `We respect our customers' privacy and do not share personal information with third parties without the customer’s consent, except as required by law`,
            ]
        },
        {
            id: 20,
            title: 'استخدام الموقع الإلكتروني',
            titleEn: 'Website Use',
            bodyList: [
                `باستخدام الموقع الإلكتروني الخاص بنا، يوافق العميل على الالتزام بشروط الاستخدام وسياسة الخصوصية الخاصة بنا`,
                `لا يجوز نسخ أو إعادة إنتاج أي جزء من المحتوى الموجود على الموقع بدون إذن كتابي مسبق من المصنع`,
            ],
            bodyListEn: [
                `By using our website, the customer agrees to comply with our terms of use and privacy policy`,
                `No part of the content on the website may be copied or reproduced without prior written permission from the Factory`,
            ]
        },
        {
            id: 21,
            title: 'القانون الواجب التطبيق',
            titleEn: 'Governing Law',
            bodyList: [
                `تخضع هذه الشروط والأحكام للقوانين السارية في دولة الإمارات العربية المتحدة`,
                `في حالة وجود أي نزاع، فإن محاكم الإمارات العربية المتحدة لها الاختصاص الحصري`,
            ],
            bodyListEn: [
                `These terms and conditions are governed by the laws of the United Arab Emirates`,
                `In case of any dispute, the UAE courts shall have exclusive jurisdiction`,
            ]
        },
        {
            id: 22,
            title: 'إخلاء المسؤولية',
            titleEn: 'Disclaimer',
            bodyList: [
                `نحن لا نتحمل أي مسؤولية عن أي أضرار ناتجة عن عوامل خارجية غير متوقعة أو ظروف غير عادية تؤثر على المنتجات`,
                `نحن غير مسؤولين عن الأضرار الناتجة عن إساءة استخدام المنتجات أو عدم اتباع التعليمات الموصى بها`,
            ],
            bodyListEn: [
                `We assume no responsibility for damages caused by external, unforeseen, or unusual circumstances that affect the products`,
                `We are not responsible for damages resulting from misuse of the products or failure to follow the recommended instructions`,
            ]
        },
        {
            id: 23,
            title: 'حقوق الملكية الفكرية',
            titleEn: 'Intellectual Property Rights',
            bodyList: [
                `جميع التصاميم والمحتويات الخاصة بنا محمية بموجب قوانين حقوق الملكية الفكرية لدولة الإمارات`,
                `لا يجوز استخدام أو استنساخ أي من تصاميمنا أو المحتوى الخاص بنا دون إذن مسبق`,
            ],
            bodyListEn: [
                `All of our designs and content are protected under the intellectual property laws of the United Arab Emirates`,
                `No designs or content may be used or reproduced without prior permission`,
            ]
        },
        {
            id: 24,
            title: 'إجراءات الشكاوى',
            titleEn: 'Complaints Procedure',
            bodyList: [
                `في حالة وجود أي شكاوى، يُرجى التواصل مع فريق خدمة العملاء لدينا لحل المشكلة`,
            ],
            bodyListEn: [
                `In case of any complaints, please contact our customer service team to resolve the issue`,
            ]
        },
        {
            id: 25,
            title: 'التواصل',
            titleEn: 'Contact',
            bodyList: [
                `لأي استفسارات تتعلق بالطلبات أو المنتجات، يمكنكم التواصل معنا عبر البريد الإلكتروني أو الهاتف`,
            ],
            bodyListEn: [
                `For any inquiries regarding orders or products, you can contact us via email or phone`,
            ]
        },
        {
            id: 26,
            title: 'الفحص والتفتيش قبل التسليم',
            titleEn: 'Inspection and Inspection Before Delivery',
            bodyList: [
                `يخضع كل منتج لعملية فحص دقيقة قبل التسليم للتأكد من جودته ومطابقته للمواصفات المطلوبة`,
                `في حالة رغبة العميل في تفتيش المنتج بنفسه قبل التسليم، يمكنه ترتيب ذلك مع فريقنا`,
            ],
            bodyListEn: [
                `Each product undergoes a thorough inspection before delivery to ensure its quality and compliance with the required specifications`,
                `If the customer wishes to inspect the product themselves before delivery, they can arrange this with our team`,
            ]
        },
        {
            id: 27,
            title: 'الالتزام بالمعايير البيئية',
            titleEn: 'Environmental Commitment',
            bodyList: [
                `نحن ملتزمون بالحفاظ على البيئة، ولذلك نستخدم أخشابًا معاد تدويرها ومواد صديقة للبيئة في جميع منتجاتنا`,
                `ندعم الممارسات المستدامة في جميع مراحل التصنيع ونتعاون مع موردين يلتزمون بنفس المعايير`,
            ],
            bodyListEn: [
                `We are committed to preserving the environment, using recycled wood and eco-friendly materials in all our products`,
                `We support sustainable practices throughout the manufacturing process and collaborate with suppliers who adhere to the same standards`,
            ]
        },
        {
            id: 28,
            title: 'حدود المسؤولية',
            titleEn: 'Limitation of Liability',
            bodyList: [
                `حدود مسؤولية المصنع تجاه أي مطالبة تتعلق بأي منتج أو خدمة لن تتجاوز قيمة المنتج المُباع`,
                `نحن غير مسؤولين عن أي أضرار اقتصادية أو خسائر معنوية قد تنجم عن استخدام المنتجات`,
            ],
            bodyListEn: [
                `The Factory's liability for any claim related to any product or service shall not exceed the value of the product sold`,
                `We are not responsible for any economic damages or emotional losses that may result from the use of the products`,
            ]
        },
        {
            id: 29,
            title: 'التعديلات على الطلبات',
            titleEn: 'Order Modifications',
            bodyList: [
                `يمكن إجراء تعديلات على الطلبات بناءً على طلب العميل خلال 24 ساعة من تقديم الطلب`,
                `بعد مرور 24 ساعة، قد يكون من الصعب إجراء أي تعديلات، خاصة إذا بدأ تصنيع المنتج`,
            ],
            bodyListEn: [
                `Order modifications can be made upon the customer’s request within 24 hours of placing the order`,
                `After 24 hours, it may be difficult to make any modifications, especially if the product’s manufacturing has already begun`,
            ]
        },
        {
            id: 30,
            title: 'تعليمات العناية بالمنتجات',
            titleEn: 'Product Care Instructions',
            bodyList: [
                `يجب على العملاء اتباع تعليمات العناية بالمنتجات للحفاظ على جودتها وطول عمرها`,
                `يتم تقديم كتيب إرشادات الصيانة مع كل منتج لتوضيح كيفية العناية به بشكل صحيح`,
            ],
            bodyListEn: [
                `Customers must follow the product care instructions to maintain the quality and longevity of the products`,
                `A maintenance guidebook is provided with each product to explain how to care for it properly`,
            ]
        },
        {
            id: 31,
            title: 'التزامات العملاء',
            titleEn: 'Customer Obligations',
            bodyList: [
                `يتعين على العملاء توفير المعلومات الصحيحة والدقيقة عند تقديم الطلبات`,
                `يجب على العملاء التأكد من توافر الظروف المناسبة لتركيب المنتجات في الموقع المطلوب`,
            ],
            bodyListEn: [
                `Customers must provide accurate and correct information when placing orders`,
                `Customers must ensure that appropriate conditions are available for product installation at the desired location`,
            ]
        },
        {
            id: 32,
            title: 'شروط التوصيل الخاصة',
            titleEn: 'Special Delivery Terms',
            bodyList: [
                `قد يتطلب التوصيل إلى المناطق النائية أو الصعبة الوصول ترتيبًا خاصًا`,
                `يتحمل العميل أي رسوم إضافية تتعلق بالتوصيل إلى تلك المناطق`,
            ],
            bodyListEn: [
                `Delivery to remote or hard-to-reach areas may require special arrangements`,
                `The customer is responsible for any additional fees related to delivery to such areas`,
            ]
        },
        {
            id: 33,
            title: 'حالات القوة القاهرة',
            titleEn: 'Force Majeure',
            bodyList: [
                `نحن غير مسؤولين عن أي تأخير أو إلغاء بسبب الظروف الخارجة عن إرادتنا، مثل الكوارث الطبيعية أو الظروف الجوية غير المتوقعة`,
                `يتم إخطار العميل في حال حدوث أي تأخير بسبب قوة قاهرة، وسنعمل على تقديم الحلول المناسبة`,
            ],
            bodyListEn: [
                `We are not responsible for any delay or cancellation due to circumstances beyond our control, such as natural disasters or unexpected weather conditions`,
                `The customer will be notified of any delay due to force majeure, and we will work to provide suitable solutions`,
            ]
        },
        {
            id: 34,
            title: 'الحقوق الرقمية',
            titleEn: 'Digital Rights',
            bodyList: [
                `جميع الصور والتصاميم والعلامات التجارية الخاصة بنا محمية بموجب قوانين الملكية الفكرية لدولة الإمارات`,
                `لا يجوز استخدام أو توزيع أي محتوى رقمي من الموقع الإلكتروني الخاص بنا دون إذن خطي مسبق`,
            ],
            bodyListEn: [
                `All images, designs, and trademarks are protected under the intellectual property laws of the UAE`,
                `No digital content from our website may be used or distributed without prior written consent`,
            ]
        },
        {
            id: 35,
            title: 'تنازل',
            titleEn: 'Waiver',
            bodyList: [
                `أي تنازل عن أي شرط من هذه الشروط والأحكام يجب أن يكون خطيًا وموقعًا من قبل كلا الطرفين`,
                `التنازل عن أي شرط لا يعني التنازل عن أي شرط آخر`,
            ],
            bodyListEn: [
                `Any waiver of any provision of these terms and conditions must be in writing and signed by both parties`,
                `A waiver of any provision does not imply a waiver of any other provision`,
            ]
        },
        {
            id: 36,
            title: 'استقلالية البنود',
            titleEn: 'Severability',
            bodyList: [
                `إذا اعتُبرت أي بند من هذه الشروط والأحكام غير قابلة للتنفيذ قانونيًا، فإن باقي البنود تظل سارية وفعالة`,
                `سيتم تعديل البند غير القابل للتنفيذ بطريقة تضمن تحقيق غرضه الأصلي بما يتوافق مع القانون`,
            ],
            bodyListEn: [
                `If any provision of these terms and conditions is found to be unenforceable under the law, the remaining provisions will remain in effect`,
                `The unenforceable provision will be modified in a way that closely reflects the original intent while complying with the law`,
            ]
        },
        {
            id: 37,
            title: 'النزاعات والتحكيم',
            titleEn: 'Disputes and Arbitration',
            bodyList: [
                `في حالة حدوث نزاع بين المصنع والعميل، يتم حل النزاع وديًا في المقام الأول`,
                `إذا تعذر حل النزاع وديًا، يمكن إحالة النزاع إلى التحكيم وفقًا لقوانين دولة الإمارات العربية المتحدة`,
            ],
            bodyListEn: [
                `In the event of a dispute between the Factory and the customer, the dispute shall first be resolved amicably`,
                `If the dispute cannot be resolved amicably, it may be referred to arbitration in accordance with the laws of the United Arab Emirates`,
            ]
        },
        {
            id: 38,
            title: 'الموافقة على الشروط',
            titleEn: 'Acceptance of Terms',
            bodyList: [
                `بموجب تقديم الطلب أو الشراء، يُقر العميل بأنه قد قرأ وفهم ووافق على هذه الشروط والأحكام`,
                `يعتبر استخدام خدمات المصنع موافقة ضمنية على الالتزام بهذه الشروط`,
            ],
            bodyListEn: [
                `By placing an order or making a purchase, the customer acknowledges that they have read, understood, and agreed to these terms and conditions`,
                `The use of the Factory's services constitutes an implicit agreement to comply with these terms`,
            ]
        },
        {
            id: 39,
            title: 'تغييرات الأسعار',
            titleEn: 'Price Changes',
            bodyList: [
                `يحتفظ المصنع بالحق في تعديل الأسعار بناءً على تكاليف المواد أو التغيرات الاقتصادية، على أن يتم إخطار العملاء مسبقًا قبل تنفيذ أي تعديل`,
                `الأسعار المعلنة في وقت تقديم الطلب تكون ملزمة للعميل والمصنع حتى يتم إتمام الطلب`,
            ],
            bodyListEn: [
                `The Factory reserves the right to adjust prices based on material costs or economic changes, provided that customers are notified in advance before any adjustment`,
                `The prices declared at the time of placing the order are binding on the customer and the Factory until the order is completed`,
            ]
        },
    ]


  return (
    <>
        {/* top */}
        <HeaderSection image={termsImage} position='bottom' />

        {/* contact */}
        <section className="terms pb-5 pt-3" dir={'rtl'}>
            <div className="container">
                <div className="row gx-0 gy-5 d-flex justify-content-center align-items-center mt-3">
                    <div className="col-12">
                        <div className="accordion" id="accordionPanelsStayOpenExample">
                            {
                                accordionItems.map((item) => {
                                    return (
                                        <div key={item.id} className="accordion-item">
                                            <h2 className="accordion-header" id={`panelsStayOpen-heading${item.id}`}>
                                                <button className="accordion-button" type="button" data-bs-toggle="collapse" data-bs-target={`#panelsStayOpen-collapse${item.id}`} aria-expanded="true" aria-controls={`panelsStayOpen-collapse${item.id}`}>
                                                    {item.title} - {item.titleEn}
                                                </button>
                                            </h2>
                                            <div id={`panelsStayOpen-collapse${item.id}`} className={`accordion-collapse collapse show`} aria-labelledby={`panelsStayOpen-heading${item.id}`}>
                                                <div className="accordion-body">
                                                    <ul>
                                                        {
                                                            item?.bodyList?.map((item) => {
                                                                return (
                                                                    <li>{item}</li>
                                                                )
                                                            })
                                                        }
                                                    </ul>
                                                    <br />
                                                    <ul dir='ltr'>
                                                        {
                                                            item?.bodyListEn?.map((item) => {
                                                                return (
                                                                    <li>{item}</li>
                                                                )
                                                            })
                                                        }
                                                    </ul>
                                                </div>
                                            </div>
                                        </div>
                                    )
                                })
                            }
                        </div>
                    </div>
                </div>
            </div>
        </section>
    </>
  )
}