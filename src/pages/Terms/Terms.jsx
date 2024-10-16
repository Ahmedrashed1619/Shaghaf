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
                `المصنع" يُشير إلى شغف الإبداع للنجارة ويُشار إليه أيضًا بـ "نحن" أو "لنا"`,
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
                `"أي تعديلات على هذه الشروط والأحكام ستكون سارية فور نشرها على الموقع الإلكتروني`,
            ],
            bodyListEn: [
                `By making any request or purchase from the factory, the customer agrees to be bound by these terms and conditions`,
                `Any modifications to these terms and conditions will be effective upon posting on the website`,
            ]
        },
        {
            id: 3,
            title: 'المنتجات',
            titleEn: 'Products',
            bodyList: [
                `جميع منتجاتنا مُصنَّعة باستخدام خشب معاد تدويره وفقًا لأعلى معايير الجودة`,
                `المنتجات مصنوعة يدويًا وقد تختلف في بعض الأحيان من حيث المظهر بسبب طبيعة الخشب المُعاد تدويره`,
                `ُيقر العميل بأن هذه الاختلافات هي جزء من الجمال الطبيعي للمنتجات المصنوعة من الخشب المُعاد تدويره`,
            ],
            bodyListEn: [
                `All our products are manufactured using recycled wood in accordance with the highest quality standards`,
                `The products are handmade and may vary in some aspects due to the nature of the recycled wood`,
                `The customer acknowledges that these variations are part of the natural beauty of the products made from recycled wood`,
            ]
        },
        {
            id: 4,
            title: 'جودة التصنيع',
            titleEn: 'Manufacturing Quality',
            bodyList: [
                `يتم اختبار جميع المنتجات للتأكد من استيفائها لمعايير الجودة والسلامة`,
                `نضمن أن جميع المنتجات التي يتم تسليمها خالية من العيوب الناتجة عن التصنيع لمدة 12 شهرًا`,
                `نحن لا نتحمل المسؤولية عن أي تغييرات طبيعية في الخشب مع مرور الوقت، مثل التشقق أو التغيرات الطفيفة في اللون`,
            ],
            bodyListEn: [
                `All products are tested to ensure compliance with quality and safety standards`,
                `We guarantee that all products delivered are free from manufacturing defects for a period of 12 months`,
                `We are not responsible for any natural changes in wood over time, such as cracking or minor color variations`,
            ]
        },
        {
            id: 5,
            title: 'الضمان',
            titleEn: 'Warranty',
            bodyList: [
                `نقدم ضمانًا على جميع منتجاتنا لمدة 12 شهرًا`,
                `لضمان يشمل العيوب الناتجة عن التصنيع أو المواد المستخدمة، ولا يشمل سوء الاستخدام`,
                `الأضرار الناتجة عن العوامل البيئية مثل التعرض للحرارة الزائدة أو الرطوبة الشديدة ليست مشمولة بالضمان`,
                `في حال ظهور عيوب خلال فترة الضمان، سنقوم بإصلاح أو استبدال المنتج مجانًا`,
            ],
            bodyListEn: [
                `We offer a warranty on all our products for a period of 12 months`,
                `The warranty covers manufacturing defects or materials used, but does not cover misuse`,
                `Natural factors such as excessive heat or extreme humidity are not covered under the warranty`,
                `In the event of defects occurring during the warranty period, we will repair or replace the product free of charge`,
            ]
        },
        {
            id: 6,
            title: 'استخدام المنتجات',
            titleEn: 'Use of Products',
            bodyList: [
                `يُطلب من العملاء استخدام المنتجات بعناية وفي الظروف المناسبة`,
                `أي استخدام غير صحيح للمنتجات، مثل التحميل الزائد أو التخزين في بيئات غير مناسبة، يؤدي إلى إلغاء الضمان`,
                `جميع المنتجات مصممة للاستخدام الداخلي ما لم يُذكر غير ذلك`,
            ],
            bodyListEn: [
                `Customers are requested to use the products with care and in appropriate conditions`,
                `Any misuse of the products, such as excessive loading or storage in unsuitable environments, will void the warranty`,
                `All products are designed for indoor use unless otherwise specified`,
            ]
        },
        {
            id: 7,
            title: 'الإستخدام غير الصحيح',
            titleEn: 'Incorrect Use',
            bodyList: [
                `إذا حدث أي ضرر للمنتجات بسبب سوء استخدام العميل أو عدم الالتزام بالتعليمات، فإن المصنع غير مسؤول عن الإصلاح أو الاستبدال`,
                `لا يتم تقديم أي ضمان على الأضرار الناتجة عن الاستخدام العنيف أو التعديلات غير المصرح بها`,
                ` يُنصح العملاء باتباع تعليمات الصيانة المُقدمة مع المنتجات لتجنب أي ضرر`,
            ],
            bodyListEn: [
                `In the event of any damage to the products due to customer misuse or non-compliance with instructions, the factory is not responsible for repairs or replacements`,
                `No warranty is provided for damages resulting from abusive use or unauthorized modifications`,
                `Customers are advised to follow maintenance instructions provided with the products to avoid any damage`,
            ]
        },
        {
            id: 8,
            title: 'التركيب والصيانة',
            titleEn: 'Installation and Maintenance',
            bodyList: [
                ` نقدم خدمات التركيب بناءً على الاتفاق مع العميل`,
                `ليتعين على العميل توفير بيئة ملائمة للتركيب والتأكد من توافر المساحة المطلوبة`,
                `أي مشاكل تنشأ عن سوء التركيب الناتج عن طرف ثالث غير المصنع ليست من مسؤوليتنا`,
                `يُنصح العملاء بتنظيف المنتجات بانتظام وفقًا لتعليمات الصيانة المرفقة`,
            ],
            bodyListEn: [
                `We offer installation services based on agreement with the customer`,
                `It is the customer's responsibility to provide a suitable environment for installation and ensure availability of the required space`,
                `Any issues arising from improper installation by a third party not affiliated with the manufacturer are not our responsibility`,
                `Customers are advised to regularly clean the products according to maintenance instructions provided`,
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
                `In the event of a need for repairs due to manufacturing defects, please contact us within the warranty period`,
                `Any repairs required outside the warranty period or resulting from misuse will be subject to additional charges`,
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
                `We are not liable for any indirect or consequential damages resulting from the use of our products`,
                `We do not assume any liability for damages resulting from misuse, negligence, or conditions beyond our control`,
            ]
        },
        {
            id: 11,
            title: 'تسليم المنتجات',
            titleEn: 'Delivery of Products',
            bodyList: [
                `يقدم المصنع خدمات التوصيل بناءً على الاتفاق مع العميل`,
                `يُرجى التأكد من صحة العنوان المقدم لضمان التسليم في الوقت المحدد`,
                `يتحمل العميل أي رسوم إضافية تتعلق بتوصيل المنتجات إلى أماكن بعيدة أو خارج المناطق المحددة`,
            ],
            bodyListEn: [
                `We offer delivery services based on agreement with the customer`,
                `Please ensure the accuracy of the provided address to ensure timely delivery`,
                `The customer is responsible for any additional charges related to delivering the products to remote locations or outside designated areas`,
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
                `We accept payments via checks, bank transfers, or cash`,
                `The customer is responsible for paying the agreed amount before the manufacturing process begins`,
                `In case of late payment, the factory reserves the right to suspend the order or cancel the order`,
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
                `The customer can cancel the order within 24 hours of placing it`,
                `In case the manufacturing process has started, the order cannot be cancelled or the amount refunded`,
                `Special orders or customized products according to customer specifications cannot be cancelled after the manufacturing process has started`,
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
                `Customized or made-to-order products are not eligible for returns except in case of manufacturing defects`,
                `In case of defects in the products, the customer can contact us within 7 days of receiving the products to request a replacement or repair`,
            ]
        },
        {
            id: 15,
            title: 'الشحن الدولي',
            titleEn: 'International Shipping',
            bodyList: [
                `نحن نقدم خدمات الشحن الدولي بناءً على طلب العميل`,
                `العميل مسؤول عن أي رسوم جمركية أو ضرائب مرتبطة بالشحن الدولي`,
            ],
            bodyListEn: [
                `We offer international shipping services based on customer request`,
                `The customer is responsible for any customs fees or taxes associated with international shipping`,
            ]
        },
        {
            id: 16,
            title: 'التعديلات على المنتجات',
            titleEn: 'Changes to Products',
            bodyList: [
                `أي تعديل على المنتجات بعد استلامها يجب أن يتم بموافقة خطية من المصنع`,
                `أي تعديلات غير مصرح بها قد تؤدي إلى إلغاء الضمان`,
            ],
            bodyListEn: [
                `Any changes to the products after receiving them must be approved in writing by the factory`,
                `Any unauthorized changes may void the warranty`,
            ]
        },
        {
            id: 17,
            title: 'سياسة الخصوصية',
            titleEn: 'Privacy Policy',
            bodyList: [
                `نحن نحترم خصوصية عملائنا ولا نقوم بمشاركة المعلومات الشخصية مع أطراف ثالثة دون موافقة العميل، باستثناء ما يقتضيه القانون`,
            ],
            bodyListEn: [
                `We respect the privacy of our customers and do not share personal information with third parties without the customer's consent, except as required by law`,
            ]
        },
        {
            id: 18,
            title: 'استخدام الموقع الإلكتروني',
            titleEn: 'Using the Website',
            bodyList: [
                `باستخدام الموقع الإلكتروني الخاص بنا، يوافق العميل على الالتزام بشروط الاستخدام وسياسة الخصوصية الخاصة بنا`,
                `لا يجوز نسخ أو إعادة إنتاج أي جزء من المحتوى الموجود على الموقع بدون إذن كتابي مسبق من المصنع`,
            ],
            bodyListEn: [
                `By using our website, the customer agrees to abide by our Terms of Use and Privacy Policy`,
                `Copying or reproducing any part of the content on the website without prior written permission from the factory is prohibited`,
            ]
        },
        {
            id: 19,
            title: 'القانون الواجب التطبيق',
            titleEn: 'Applicable Law',
            bodyList: [
                `تخضع هذه الشروط والأحكام للقوانين السارية في دولة الإمارات العربية المتحدة`,
                `في حالة وجود أي نزاع، فإن محاكم الإمارات العربية المتحدة لها الاختصاص الحصري`,
            ],
            bodyListEn: [
                `These terms and conditions are governed by the laws of the United Arab Emirates`,
                `In case of any dispute, the courts of the United Arab Emirates have exclusive jurisdiction`,
            ]
        },
        {
            id: 20,
            title: 'إخلاء المسؤولية',
            titleEn: 'Disclaimer',
            bodyList: [
                `نحن لا نتحمل أي مسؤولية عن أي أضرار ناتجة عن عوامل خارجية غير متوقعة أو ظروف غير عادية تؤثر على المنتجات`,
                `نحن غير مسؤولين عن الأضرار الناتجة عن إساءة استخدام المنتجات أو عدم اتباع التعليمات الموصى بها`,
            ],
            bodyListEn: [
                `We are not responsible for any damages resulting from unforeseen or extraordinary circumstances that affect the products`,
                `We are not responsible for any damages resulting from misuse of the products or failure to follow recommended instructions`,
            ]
        },
        {
            id: 21,
            title: 'حقوق الملكية الفكرية',
            titleEn: 'Intellectual Property Rights',
            bodyList: [
                `جميع التصاميم والمحتويات الخاصة بنا محمية بموجب قوانين حقوق الملكية الفكرية لدولة الإمارات`,
                `لا يجوز استخدام أو استنساخ أي من تصاميمنا أو المحتوى الخاص بنا دون إذن مسبق`,
            ],
            bodyListEn: [
                `All designs and content on our website are protected by intellectual property laws in the United Arab Emirates`,
                `Copying or reproducing any of our designs or content without prior permission is prohibited`,
            ]
        },
        {
            id: 22,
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
            id: 23,
            title: 'التواصل',
            titleEn: 'Contact Us',
            bodyList: [
                `لأي استفسارات تتعلق بالطلبات أو المنتجات، يمكنكم التواصل معنا عبر البريد الإلكتروني أو الهاتف`,
            ],
            bodyListEn: [
                `For any inquiries related to orders or products, you can contact us via email or phone`,
            ]
        },
        {
            id: 24,
            title: 'الفحص والتفتيش قبل التسليم',
            titleEn: 'Inspection Before Delivery',
            bodyList: [
                `يخضع كل منتج لعملية فحص دقيقة قبل التسليم للتأكد من جودته ومطابقته للمواصفات المطلوبة`,
                `في حالة رغبة العميل في تفتيش المنتج بنفسه قبل التسليم، يمكنه ترتيب ذلك مع فريقنا`,
            ],
            bodyListEn: [
                `Each product undergoes a thorough inspection process before delivery to ensure its quality and compliance with the required specifications`,
                `In case the customer wishes to inspect the product himself before delivery, he can arrange that with our team`,
            ]
        },
        {
            id: 25,
            title: 'الالتزام بالمعايير البيئية',
            titleEn: 'Environmental Standards',
            bodyList: [
                `نحن ملتزمون بالحفاظ على البيئة، ولذلك نستخدم أخشابًا معاد تدويرها ومواد صديقة للبيئة في جميع منتجاتنا`,
                `ندعم الممارسات المستدامة في جميع مراحل التصنيع ونتعاون مع موردين يلتزمون بنفس المعايير`,
            ],
            bodyListEn: [
                `We are committed to preserving the environment, which is why we use recycled wood and environmentally friendly materials in all our products`,
                `We support sustainable practices throughout the manufacturing process and collaborate with suppliers who adhere to the same standards`,
            ]
        },
        {
            id: 26,
            title: 'حدود المسؤولية',
            titleEn: 'Limitation of Liability',
            bodyList: [
                `حدود مسؤولية المصنع تجاه أي مطالبة تتعلق بأي منتج أو خدمة لن تتجاوز قيمة المنتج المُباع`,
                `نحن غير مسؤولين عن أي أضرار اقتصادية أو خسائر معنوية قد تنجم عن استخدام المنتجات`,
            ],
            bodyListEn: [
                `The liability of the manufacturer towards any claim related to any product or service shall not exceed the value of the sold product`,
                `We are not responsible for any economic or emotional damages that may result from the use of our products`,
            ]
        },
        {
            id: 27,
            title: 'التعديلات على الطلبات',
            titleEn: 'Order Modifications',
            bodyList: [
                `يمكن إجراء تعديلات على الطلبات بناءً على طلب العميل خلال 24 ساعة من تقديم الطلب`,
                `بعد مرور 24 ساعة، قد يكون من الصعب إجراء أي تعديلات، خاصة إذا بدأ تصنيع المنتج`,
            ],
            bodyListEn: [
                `Order modifications can be made upon customer request within 24 hours of placing the order`,
                `After 24 hours, it may be difficult to make any modifications, especially if the product has already started manufacturing`,
            ]
        },
        {
            id: 28,
            title: 'تعليمات العناية بالمنتجات',
            titleEn: 'Product Care Instructions',
            bodyList: [
                `يجب على العملاء اتباع تعليمات العناية بالمنتجات للحفاظ على جودتها وطول عمرها`,
                `يتم تقديم كتيب إرشادات الصيانة مع كل منتج لتوضيح كيفية العناية به بشكل صحيح`,
            ],
            bodyListEn: [
                `Customers are advised to follow product care instructions to maintain their quality and lifespan`,
                `A maintenance booklet is provided with each product to guide customers on how to care for it properly`,
            ]
        },
        {
            id: 29,
            title: 'التزامات العملاء',
            titleEn: 'Customer Obligations',
            bodyList: [
                `يتعين على العملاء توفير المعلومات الصحيحة والدقيقة عند تقديم الطلبات`,
                `يجب على العملاء التأكد من توافر الظروف المناسبة لتركيب المنتجات في الموقع المطلوب`,
            ],
            bodyListEn: [
                `Customers are required to provide accurate and accurate information when placing orders`,
                `Customers are required to ensure that the appropriate conditions are available for installing the products at the desired location`,
            ]
        },
        {
            id: 30,
            title: 'شروط التوصيل الخاصة',
            titleEn: 'Special Delivery Terms',
            bodyList: [
                `قد يتطلب التوصيل إلى المناطق النائية أو الصعبة الوصول ترتيبًا خاصًا`,
                `يتحمل العميل أي رسوم إضافية تتعلق بالتوصيل إلى تلك المناطق`,
            ],
            bodyListEn: [
                `Delivering to remote or hard-to-reach areas may require special arrangements`,
                `Customers are responsible for any additional charges related to delivery to those areas`,
            ]
        },
        {
            id: 31,
            title: 'حالات القوة القاهرة',
            titleEn: 'Force Majeure',
            bodyList: [
                `نحن غير مسؤولين عن أي تأخير أو إلغاء بسبب الظروف الخارجة عن إرادتنا، مثل الكوارث الطبيعية أو الظروف الجوية غير المتوقعة`,
                `يتم إخطار العميل في حال حدوث أي تأخير بسبب قوة قاهرة، وسنعمل على تقديم الحلول المناسبة`,
            ],
            bodyListEn: [
                `We are not responsible for any delays or cancellations due to circumstances beyond our control, such as natural disasters or unforeseen weather conditions`,
                `Customers will be notified in case of any delay due to force majeure, and we will work to provide suitable solutions`,
            ]
        },
        {
            id: 32,
            title: 'الحقوق الرقمية',
            titleEn: 'Digital Rights',
            bodyList: [
                `جميع الصور والتصاميم والعلامات التجارية الخاصة بنا محمية بموجب قوانين الملكية الفكرية لدولة الإمارات`,
                `لا يجوز استخدام أو توزيع أي محتوى رقمي من الموقع الإلكتروني الخاص بنا دون إذن خطي مسبق`,
            ],
            bodyListEn: [
                `All our images, designs, and trademarks are protected under the intellectual property laws of the United Arab Emirates`,
                `It is prohibited to use or distribute any digital content from our website without prior written consent`,
            ]
        },
        {
            id: 33,
            title: 'تنازل',
            titleEn: 'Waiver',
            bodyList: [
                `أي تنازل عن أي شرط من هذه الشروط والأحكام يجب أن يكون خطيًا وموقعًا من قبل كلا الطرفين`,
                `التنازل عن أي شرط لا يعني التنازل عن أي شرط آخر`,
            ],
            bodyListEn: [
                `Any waiver of any term in these terms and conditions must be in writing and signed by both parties`,
                `Waiver of any term does not mean waiver of any other term`,
            ]
        },
        {
            id: 34,
            title: 'استقلالية البنود',
            titleEn: 'Independence of Terms',
            bodyList: [
                `إذا اعتُبرت أي بند من هذه الشروط والأحكام غير قابلة للتنفيذ قانونيًا، فإن باقي البنود تظل سارية وفعالة`,
                `سيتم تعديل البند غير القابل للتنفيذ بطريقة تضمن تحقيق غرضه الأصلي بما يتوافق مع القانون`,
            ],
            bodyListEn: [
                `If any term in these terms and conditions is deemed unenforceable, the remaining terms shall remain in full force and effect`,
                `The unenforceable term will be modified in a manner that achieves its original purpose while complying with the law`,
            ]
        },
        {
            id: 35,
            title: 'النزاعات والتحكيم',
            titleEn: 'Disputes and Arbitration',
            bodyList: [
                `في حالة حدوث نزاع بين المصنع والعميل، يتم حل النزاع وديًا في المقام الأول`,
                `إذا تعذر حل النزاع وديًا، يمكن إحالة النزاع إلى التحكيم وفقًا لقوانين دولة الإمارات العربية المتحدة`,
            ],
            bodyListEn: [
                `In the event of a dispute between the manufacturer and the customer, the dispute shall be resolved by mediation in the first instance`,
                `If mediation fails to resolve the dispute, the dispute may be referred to arbitration in accordance with the laws of the United Arab Emirates`,
            ]
        },
        {
            id: 36,
            title: 'الموافقة على الشروط',
            titleEn: 'Acceptance of Terms',
            bodyList: [
                `بموجب تقديم الطلب أو الشراء، يُقر العميل بأنه قد قرأ وفهم ووافق على هذه الشروط والأحكام`,
                `يعتبر استخدام خدمات المصنع موافقة ضمنية على الالتزام بهذه الشروط`,
            ],
            bodyListEn: [
                `By submitting an order or purchase, the customer acknowledges that he has read, understood, and agreed to these terms and conditions`,
                `Use of the manufacturer's services constitutes implied acceptance of these terms`,
            ]
        },
        {
            id: 37,
            title: 'تغييرات الأسعار',
            titleEn: 'Price Changes',
            bodyList: [
                `يحتفظ المصنع بالحق في تعديل الأسعار بناءً على تكاليف المواد أو التغيرات الاقتصادية، على أن يتم إخطار العملاء مسبقًا قبل تنفيذ أي تعديل`,
                `الأسعار المعلنة في وقت تقديم الطلب تكون ملزمة للعميل والمصنع حتى يتم إتمام الطلب`,
            ],
            bodyListEn: [
                `The manufacturer reserves the right to adjust prices based on material costs or economic changes, provided that customers are notified in advance before any adjustment is made`,
                `The prices announced at the time of order placement are binding for the customer and the manufacturer until the order is completed`,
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