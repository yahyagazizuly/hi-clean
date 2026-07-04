import type { Locale } from "./routing";

export type ServiceAgreementField = {
  label: string;
  value: string;
};

export type ServiceAgreementSection = {
  title: string;
  paragraphs?: string[];
  bullets?: string[];
  options?: string[];
  fields?: ServiceAgreementField[];
};

export type ServiceAgreementContent = {
  version: string;
  title: string;
  subtitle: string;
  intro: string;
  parties: {
    title: string;
    fields: ServiceAgreementField[];
  }[];
  sections: ServiceAgreementSection[];
  signatures: {
    title: string;
    fields: ServiceAgreementField[];
  }[];
  finalNote: string;
};

const providerFields = {
  tr: [
    { label: "Ticaret Unvanı", value: "HI CLEAN" },
    { label: "Vergi No", value: "9870225778" },
    {
      label: "Kayıtlı Adres",
      value:
        "Kayabaşı Mah. Adnan Menderes Blv. A1 No: 7 B İç Kapı No: 25 Başakşehir / İstanbul",
    },
    { label: "Telefon", value: "+90 552 397 33 33" },
    { label: "Yetkili Kişi", value: "HAMZA YUSUFOĞLU" },
  ],
  ru: [
    { label: "Коммерческое наименование", value: "HI CLEAN" },
    { label: "Налоговый номер", value: "9870225778" },
    {
      label: "Зарегистрированный адрес",
      value:
        "Kayabaşı Mah. Adnan Menderes Blv. A1 No: 7 B İç Kapı No: 25 Başakşehir / İstanbul",
    },
    { label: "Телефон", value: "+90 552 397 33 33" },
    { label: "Уполномоченное лицо", value: "HAMZA YUSUFOĞLU" },
  ],
  en: [
    { label: "Trade Name", value: "HI CLEAN" },
    { label: "Tax No", value: "9870225778" },
    {
      label: "Registered Address",
      value:
        "Kayabaşı Mah. Adnan Menderes Blv. A1 No: 7 B İç Kapı No: 25 Başakşehir / İstanbul",
    },
    { label: "Phone", value: "+90 552 397 33 33" },
    { label: "Authorized Person", value: "HAMZA YUSUFOĞLU" },
  ],
} satisfies Record<Locale, ServiceAgreementField[]>;

export const serviceAgreements = {
  tr: {
    version: "HiClean_Hizmet_Sozlesmesi",
    title: "Temizlik Hizmeti Sözleşmesi",
    subtitle:
      "Türk Borçlar Kanunu ve Tüketicinin Korunması Hakkında Kanun hükümleri çerçevesinde",
    intro:
      "İşbu sözleşme, yukarıda kimlik bilgileri yer alan taraflar arasında aşağıdaki şart ve koşullarda akdedilmiştir.",
    parties: [
      {
        title: "Hizmet Veren",
        fields: providerFields.tr,
      },
      {
        title: "Hizmet Alan",
        fields: [
          { label: "Ad-Soyad / Unvan", value: "Talep formunda girilen bilgiler" },
          {
            label: "T.C. Kimlik No / Vergi No",
            value: "Gerekli olması halinde hizmet öncesinde paylaşılır",
          },
          { label: "Adres", value: "Talep formunda girilen adres" },
          { label: "Telefon", value: "Talep formunda girilen telefon" },
          { label: "E-posta", value: "Talep formunda girilen e-posta" },
        ],
      },
    ],
    sections: [
      {
        title: "Madde 1 - Sözleşmenin Konusu",
        paragraphs: [
          "Bu sözleşme; Hizmet Veren'in, aşağıda belirtilen hizmet türleri ve koşullar çerçevesinde Hizmet Alan'ın belirlenen mekanlarında profesyonel temizlik hizmeti sunmasına ilişkin karşılıklı hak ve yükümlülükleri düzenlemektedir.",
        ],
      },
      {
        title: "Madde 2 - Hizmetin Kapsamı ve Türü",
        paragraphs: [
          "Taraflarca mutabık kalınan hizmet türü aşağıdaki seçeneklerden biri veya birkaçı olabilir.",
        ],
        options: [
          "Periyodik Genel Temizlik",
          "İnşaat Sonrası Temizlik",
          "Derinlemesine (Detaylı) Temizlik",
          "Cam / Cephe Temizliği",
          "Ofis / Ticari Alan Temizliği",
          "Halı & Koltuk Yıkama",
          "Tadilat Sonrası Temizlik",
          "Diğer",
        ],
        fields: [
          { label: "Hizmet Adresi", value: "Talep formunda belirtilen adres" },
          {
            label: "Hizmet Tarihi / Periyodu",
            value: "Talep formunda seçilen tarih, saat ve sıklık",
          },
        ],
      },
      {
        title: "Madde 3 - Hizmet Bedeli ve Ödeme Koşulları",
        paragraphs: [
          "Hizmet bedeli taraflarca KDV hariç hizmet bedeli, KDV oranı, KDV tutarı ve KDV dahil toplam tutar üzerinden belirlenir.",
          "Ödeme yöntemi nakit, banka havalesi / EFT veya kredi kartı olabilir. Ödeme zamanı hizmet öncesi, hizmet sonrası veya taraflarca ayrıca kararlaştırılan süre içinde olabilir.",
          "Havale ile ödeme yapılması halinde IBAN ve banka bilgileri ayrıca paylaşılır.",
          "Periyodik hizmetlerde her fatura dönemi için ayrı fatura düzenlenecek olup gecikme faizi, TBK md. 120 uyarınca yasal oran üzerinden hesaplanır.",
        ],
        fields: [
          { label: "Hizmet Bedeli (KDV Hariç)", value: "Talep sonrası belirlenir" },
          { label: "KDV Oranı", value: "Yasal oran" },
          { label: "KDV Tutarı", value: "Hizmet bedeline göre hesaplanır" },
          { label: "Toplam (KDV Dahil)", value: "Talep özeti veya teklif üzerinde belirtilir" },
          {
            label: "Ödeme Yöntemi",
            value: "Nakit; Banka Havalesi / EFT; Kredi Kartı",
          },
          {
            label: "Ödeme Zamanı",
            value: "Hizmet öncesi; hizmet sonrası; tarafların belirlediği gün içinde",
          },
          { label: "Hesap Bilgileri", value: "IBAN: TR ...; Banka: ..." },
        ],
      },
      {
        title: "Madde 4 - Hizmet Veren'in Yükümlülükleri",
        bullets: [
          "Hizmet personelinin mesleki eğitimli ve güvenlik soruşturması yapılmış olmasını sağlamak.",
          "Kullanılacak temizlik malzeme ve ekipmanların sağlıklı, güvenli ve çevreye duyarlı olmasını temin etmek.",
          "Hizmet sırasında mekanda bulunan eşya ve varlıklara özenle davranmak, hasar meydana gelmesini önlemek.",
          "İşbu sözleşmede belirlenen süre ve standartta hizmeti eksiksiz ifa etmek (TBK md. 112).",
          "Herhangi bir arıza, kaza veya hasar durumunda Hizmet Alan'ı derhal bilgilendirmek.",
          "Sözleşme kapsamında öğrenilen kişisel veri ve mekan bilgilerini gizli tutmak (KVKK md. 12).",
        ],
      },
      {
        title: "Madde 5 - Hizmet Alan'ın Yükümlülükleri",
        bullets: [
          "Hizmet için belirlenen tarihte mekanı erişime hazır bulundurmak ve personele gerekli girişi sağlamak.",
          "Hizmet bedelini sözleşmede kararlaştırılan süre ve yöntemle ödemek (TBK md. 207).",
          "Mekanda bulunan kırılgan, değerli veya özel ilgi gerektiren eşyaları önceden bildirmek.",
          "Hizmet personelinin güvenli çalışmasına uygun ortam sağlamak.",
          "Memnuniyetsizlik veya şikayet durumlarını hizmet tarihinden itibaren 24 (yirmi dört) saat içinde bildirmek.",
        ],
      },
      {
        title: "Madde 6 - Hasar ve Sorumluluk",
        paragraphs: [
          "Hizmet sırasında personelin kusuru nedeniyle meydana gelen mülk veya eşya hasarından Hizmet Veren, TBK md. 49 vd. hükümleri uyarınca sorumludur. Hasarın tespiti için taraflar ortak tutanak tutacaktır. Hizmet Alan'ın önceden bildirmediği kırılgan/değerli eşyaların hasarından Hizmet Veren sorumlu tutulamaz. Hizmet Veren'in toplam sorumluluğu hiçbir halde tek seferlik hizmet bedelinin 10 (on) katını aşamaz.",
        ],
      },
      {
        title: "Madde 7 - İptal Koşulları",
        paragraphs: [
          "Hizmet Alan, hizmet tarihinden en az 48 (kırk sekiz) saat önce yazılı bildirimde bulunarak hizmeti iptal edebilir; bu durumda herhangi bir ücret tahakkuk etmez. 48 saatten kısa sürede Hizmet Alan tarafından yapılan iptallerde sözleşme bedelinin %25 (yüzde yirmi beş)'i cayma bedeli olarak tahsil edilir. Hizmet Veren'in hizmeti ifa edememesi durumunda alternatif tarih sunulur; Hizmet Alan'ın reddetmesi halinde tam iade yapılır (TBK md. 125).",
        ],
      },
      {
        title: "Madde 8 - Sözleşmenin Feshi",
        paragraphs: [
          "Periyodik hizmet sözleşmeleri; taraflardan birinin diğerine 15 (on beş) gün önceden yazılı bildirimde bulunması ile sona erdirilir. Taraflardan birinin yükümlülüklerini ihlal etmesi halinde karşı taraf, TBK md. 123-124 uyarınca uygun süre vererek ihlali gidermesini isteyebilir; aksi halde sözleşmeyi tazminatsız feshedebilir.",
        ],
      },
      {
        title: "Madde 9 - Gizlilik ve KVKK",
        paragraphs: [
          "Hizmet Veren, bu sözleşme kapsamında öğrendiği kişisel veriler, mekan bilgileri ve iş sırlarını sözleşme süresi boyunca ve sona ermesinden itibaren 3 (üç) yıl boyunca gizli tutmayı taahhüt eder. Kişisel veriler, 6698 sayılı Kişisel Verilerin Korunması Kanunu hükümleri çerçevesinde işlenecektir. Bu kapsamda Hizmet Alan'a ayrıca Aydınlatma Metni sunulmuştur.",
        ],
      },
      {
        title: "Madde 10 - Uyuşmazlık Çözümü",
        paragraphs: [
          "İşbu sözleşmeden doğabilecek uyuşmazlıklarda öncelikle taraflar arası müzakere yoluna başvurulacaktır. Tüketici sıfatıyla hareket eden Hizmet Alan, 6502 sayılı Tüketicinin Korunması Hakkında Kanun kapsamında Tüketici Hakem Heyeti'ne başvurabilir. Diğer uyuşmazlıklarda İstanbul Mahkemeleri ve İcra Müdürlükleri yetkilidir; Türk hukuku uygulanır.",
        ],
      },
      {
        title: "Madde 11 - Yürürlük",
        paragraphs: [
          "İşbu sözleşme, taraflarca imzalandığı tarihte yürürlüğe girer. 2 (iki) nüsha olarak hazırlanmış olup birer nüshası taraflarda kalmaktadır. Sözleşmede yer almayan hususlarda Türk Borçlar Kanunu ve ilgili mevzuat hükümleri uygulanır.",
        ],
      },
    ],
    signatures: [
      {
        title: "Hizmet Veren",
        fields: [
          { label: "Şirket Adı", value: "HI CLEAN" },
          { label: "Yetkili", value: "HAMZA YUSUFOĞLU" },
          { label: "Tarih", value: "Hizmet öncesinde belirlenir" },
          { label: "İmza / Kaşe", value: "Hizmet öncesinde tamamlanır" },
        ],
      },
      {
        title: "Hizmet Alan",
        fields: [
          { label: "Ad-Soyad / Unvan", value: "Talep formunda girilen bilgiler" },
          {
            label: "T.C. Kimlik No",
            value: "Gerekli olması halinde hizmet öncesinde paylaşılır",
          },
          { label: "Tarih", value: "Hizmet öncesinde belirlenir" },
          { label: "İmza", value: "Hizmet öncesinde tamamlanır" },
        ],
      },
    ],
    finalNote: "İşbu sözleşme, taraflarca okunup anlaşılarak imzalanmıştır.",
  },
  ru: {
    version: "HiClean_Hizmet_Sozlesmesi",
    title: "Договор на оказание услуг уборки",
    subtitle:
      "В рамках положений Турецкого обязательственного кодекса и Закона о защите потребителей",
    intro:
      "Настоящий договор заключается между сторонами, идентификационные данные которых указаны выше, на следующих условиях.",
    parties: [
      {
        title: "Исполнитель",
        fields: providerFields.ru,
      },
      {
        title: "Заказчик",
        fields: [
          { label: "Имя и фамилия / Наименование", value: "Данные, введенные в форме заявки" },
          {
            label: "T.C. Kimlik No / Налоговый номер",
            value: "Передается до услуги при необходимости",
          },
          { label: "Адрес", value: "Адрес, введенный в форме заявки" },
          { label: "Телефон", value: "Телефон, введенный в форме заявки" },
          { label: "Эл. почта", value: "Эл. почта, введенная в форме заявки" },
        ],
      },
    ],
    sections: [
      {
        title: "Статья 1 - Предмет договора",
        paragraphs: [
          "Настоящий договор регулирует взаимные права и обязанности сторон, связанные с оказанием Исполнителем профессиональных услуг уборки в помещениях Заказчика в рамках указанных ниже видов услуг и условий.",
        ],
      },
      {
        title: "Статья 2 - Объем и вид услуги",
        paragraphs: [
          "Согласованный сторонами вид услуги может включать один или несколько вариантов ниже.",
        ],
        options: [
          "Периодическая генеральная уборка",
          "Уборка после строительства",
          "Глубокая (детальная) уборка",
          "Мытье окон / фасадов",
          "Уборка офиса / коммерческого помещения",
          "Чистка ковров и диванов",
          "Уборка после ремонта",
          "Другое",
        ],
        fields: [
          { label: "Адрес услуги", value: "Адрес, указанный в форме заявки" },
          {
            label: "Дата / период услуги",
            value: "Дата, время и частота, выбранные в форме заявки",
          },
        ],
      },
      {
        title: "Статья 3 - Стоимость услуги и условия оплаты",
        paragraphs: [
          "Стоимость услуги определяется сторонами с учетом стоимости без НДС, ставки НДС, суммы НДС и общей суммы с НДС.",
          "Оплата может быть произведена наличными, банковским переводом / EFT или кредитной картой. Срок оплаты может быть до услуги, после услуги или в иной срок, отдельно согласованный сторонами.",
          "При оплате переводом IBAN и банковские реквизиты передаются отдельно.",
          "Для периодических услуг за каждый расчетный период выставляется отдельный счет, а пеня за просрочку рассчитывается по законной ставке согласно статье 120 TBK.",
        ],
        fields: [
          { label: "Стоимость услуги (без НДС)", value: "Определяется после заявки" },
          { label: "Ставка НДС", value: "Законная ставка" },
          { label: "Сумма НДС", value: "Рассчитывается по стоимости услуги" },
          { label: "Итого (с НДС)", value: "Указывается в резюме заявки или предложении" },
          {
            label: "Способ оплаты",
            value: "Наличные; банковский перевод / EFT; кредитная карта",
          },
          {
            label: "Срок оплаты",
            value: "До услуги; после услуги; в срок, согласованный сторонами",
          },
          { label: "Реквизиты счета", value: "IBAN: TR ...; Банк: ..." },
        ],
      },
      {
        title: "Статья 4 - Обязанности Исполнителя",
        bullets: [
          "Обеспечить, чтобы персонал был профессионально обучен и прошел проверку безопасности.",
          "Обеспечить использование здоровых, безопасных и экологичных чистящих материалов и оборудования.",
          "Бережно относиться к вещам и имуществу в помещении во время услуги и предотвращать ущерб.",
          "Выполнить услугу полностью, в срок и по стандартам, указанным в настоящем договоре (ст. 112 TBK).",
          "Немедленно уведомить Заказчика о любой неисправности, аварии или ущербе.",
          "Сохранять конфиденциальность персональных данных и сведений о помещении, полученных в рамках договора (ст. 12 KVKK).",
        ],
      },
      {
        title: "Статья 5 - Обязанности Заказчика",
        bullets: [
          "В назначенную дату обеспечить доступ к помещению и предоставить персоналу необходимый вход.",
          "Оплатить стоимость услуги в срок и способом, согласованными в договоре (ст. 207 TBK).",
          "Заранее сообщить о хрупких, ценных или требующих особого внимания предметах в помещении.",
          "Обеспечить условия для безопасной работы персонала.",
          "Сообщать о недовольстве или жалобах в течение 24 (двадцати четырех) часов с даты оказания услуги.",
        ],
      },
      {
        title: "Статья 6 - Ущерб и ответственность",
        paragraphs: [
          "Исполнитель несет ответственность за ущерб имуществу или вещам, возникший по вине персонала во время оказания услуги, согласно ст. 49 и последующим положениям TBK. Для фиксации ущерба стороны составляют совместный акт. Исполнитель не несет ответственность за повреждение хрупких или ценных предметов, о которых Заказчик заранее не сообщил. Общая ответственность Исполнителя ни при каких обстоятельствах не может превышать 10 (десятикратный) размер стоимости разовой услуги.",
        ],
      },
      {
        title: "Статья 7 - Условия отмены",
        paragraphs: [
          "Заказчик может отменить услугу письменным уведомлением минимум за 48 (сорок восемь) часов до даты услуги; в таком случае плата не начисляется. При отмене Заказчиком менее чем за 48 часов взимается 25% (двадцать пять процентов) договорной суммы как плата за отказ. Если Исполнитель не может оказать услугу, предлагается альтернативная дата; при отказе Заказчика производится полный возврат (ст. 125 TBK).",
        ],
      },
      {
        title: "Статья 8 - Расторжение договора",
        paragraphs: [
          "Периодические договоры услуг прекращаются письменным уведомлением одной стороны другой стороне за 15 (пятнадцать) дней. Если одна из сторон нарушает обязательства, другая сторона может, согласно ст. 123-124 TBK, предоставить разумный срок для устранения нарушения; при неустранении нарушения договор может быть расторгнут без компенсации.",
        ],
      },
      {
        title: "Статья 9 - Конфиденциальность и KVKK",
        paragraphs: [
          "Исполнитель обязуется сохранять конфиденциальность персональных данных, сведений о помещении и коммерческой тайны, полученных в рамках настоящего договора, в течение срока действия договора и 3 (трех) лет после его окончания. Персональные данные обрабатываются в соответствии с Законом Турции N 6698 о защите персональных данных. В этом контексте Заказчику также предоставлен информационный текст.",
        ],
      },
      {
        title: "Статья 10 - Урегулирование споров",
        paragraphs: [
          "По спорам, которые могут возникнуть из настоящего договора, стороны сначала обращаются к переговорам. Заказчик, действующий как потребитель, может обратиться в Потребительский арбитражный комитет в рамках Закона N 6502 о защите потребителей. По другим спорам компетентны суды и исполнительные органы Стамбула; применяется турецкое право.",
        ],
      },
      {
        title: "Статья 11 - Вступление в силу",
        paragraphs: [
          "Настоящий договор вступает в силу с даты подписания сторонами. Он подготовлен в 2 (двух) экземплярах, по одному для каждой стороны. По вопросам, не урегулированным договором, применяются положения Турецкого обязательственного кодекса и соответствующего законодательства.",
        ],
      },
    ],
    signatures: [
      {
        title: "Исполнитель",
        fields: [
          { label: "Название компании", value: "HI CLEAN" },
          { label: "Уполномоченное лицо", value: "HAMZA YUSUFOĞLU" },
          { label: "Дата", value: "Определяется до услуги" },
          { label: "Подпись / печать", value: "Оформляется до услуги" },
        ],
      },
      {
        title: "Заказчик",
        fields: [
          { label: "Имя и фамилия / Наименование", value: "Данные, введенные в форме заявки" },
          {
            label: "T.C. Kimlik No",
            value: "Передается до услуги при необходимости",
          },
          { label: "Дата", value: "Определяется до услуги" },
          { label: "Подпись", value: "Оформляется до услуги" },
        ],
      },
    ],
    finalNote: "Настоящий договор прочитан, понят и подписан сторонами.",
  },
  en: {
    version: "HiClean_Hizmet_Sozlesmesi",
    title: "Cleaning Service Agreement",
    subtitle:
      "Within the framework of the Turkish Code of Obligations and Consumer Protection Law",
    intro:
      "This agreement is concluded between the parties whose identification details are stated above under the following terms and conditions.",
    parties: [
      {
        title: "Service Provider",
        fields: providerFields.en,
      },
      {
        title: "Service Recipient",
        fields: [
          { label: "Name-Surname / Title", value: "Details entered in the request form" },
          {
            label: "T.C. Identity No / Tax No",
            value: "Shared before service if required",
          },
          { label: "Address", value: "Address entered in the request form" },
          { label: "Phone", value: "Phone entered in the request form" },
          { label: "Email", value: "Email entered in the request form" },
        ],
      },
    ],
    sections: [
      {
        title: "Article 1 - Subject of the Agreement",
        paragraphs: [
          "This agreement regulates the mutual rights and obligations regarding the Service Provider's provision of professional cleaning services at the Service Recipient's designated premises within the framework of the service types and conditions stated below.",
        ],
      },
      {
        title: "Article 2 - Scope and Type of Service",
        paragraphs: [
          "The service type agreed by the parties may be one or more of the options below.",
        ],
        options: [
          "Periodic General Cleaning",
          "Post-Construction Cleaning",
          "Deep (Detailed) Cleaning",
          "Window / Facade Cleaning",
          "Office / Commercial Area Cleaning",
          "Carpet & Sofa Washing",
          "Post-Renovation Cleaning",
          "Other",
        ],
        fields: [
          { label: "Service Address", value: "Address stated in the request form" },
          {
            label: "Service Date / Period",
            value: "Date, time, and frequency selected in the request form",
          },
        ],
      },
      {
        title: "Article 3 - Service Fee and Payment Terms",
        paragraphs: [
          "The service fee is determined by the parties based on the service fee excluding VAT, VAT rate, VAT amount, and total amount including VAT.",
          "The payment method may be cash, bank transfer / EFT, or credit card. The payment time may be before service, after service, or within another period separately agreed by the parties.",
          "If payment is made by bank transfer, IBAN and bank details are shared separately.",
          "For periodic services, a separate invoice is issued for each billing period, and default interest is calculated at the legal rate under Article 120 of the Turkish Code of Obligations.",
        ],
        fields: [
          { label: "Service Fee (Excluding VAT)", value: "Determined after the request" },
          { label: "VAT Rate", value: "Legal rate" },
          { label: "VAT Amount", value: "Calculated from the service fee" },
          { label: "Total (Including VAT)", value: "Shown in the request summary or quote" },
          {
            label: "Payment Method",
            value: "Cash; Bank Transfer / EFT; Credit Card",
          },
          {
            label: "Payment Time",
            value: "Before service; after service; within the period agreed by the parties",
          },
          { label: "Account Details", value: "IBAN: TR ...; Bank: ..." },
        ],
      },
      {
        title: "Article 4 - Obligations of the Service Provider",
        bullets: [
          "Ensure that service personnel are professionally trained and have undergone security screening.",
          "Ensure that cleaning materials and equipment to be used are healthy, safe, and environmentally conscious.",
          "Treat the goods and assets in the premises carefully during service and prevent damage.",
          "Perform the service completely within the time and standard determined in this agreement (Article 112 of the Turkish Code of Obligations).",
          "Immediately inform the Service Recipient in case of any malfunction, accident, or damage.",
          "Keep personal data and premises information learned under the agreement confidential (Article 12 of KVKK).",
        ],
      },
      {
        title: "Article 5 - Obligations of the Service Recipient",
        bullets: [
          "Keep the premises ready for access on the service date and provide the necessary entry to personnel.",
          "Pay the service fee within the time and by the method agreed in the agreement (Article 207 of the Turkish Code of Obligations).",
          "Notify in advance of fragile, valuable, or special-care items located in the premises.",
          "Provide an environment suitable for safe work by service personnel.",
          "Report dissatisfaction or complaints within 24 (twenty-four) hours from the service date.",
        ],
      },
      {
        title: "Article 6 - Damage and Liability",
        paragraphs: [
          "The Service Provider is responsible for property or item damage caused by the fault of personnel during service under Article 49 and following provisions of the Turkish Code of Obligations. The parties will prepare a joint report to determine the damage. The Service Provider cannot be held responsible for damage to fragile or valuable items that the Service Recipient did not notify in advance. The Service Provider's total liability cannot under any circumstances exceed 10 (ten) times the fee of a one-time service.",
        ],
      },
      {
        title: "Article 7 - Cancellation Conditions",
        paragraphs: [
          "The Service Recipient may cancel the service by written notice at least 48 (forty-eight) hours before the service date; in this case no fee accrues. For cancellations made by the Service Recipient less than 48 hours before the service, 25% (twenty-five percent) of the contract amount is collected as a withdrawal fee. If the Service Provider cannot perform the service, an alternative date is offered; if the Service Recipient rejects it, a full refund is made (Article 125 of the Turkish Code of Obligations).",
        ],
      },
      {
        title: "Article 8 - Termination of the Agreement",
        paragraphs: [
          "Periodic service agreements may be terminated by one party giving the other party 15 (fifteen) days' prior written notice. If one party breaches its obligations, the other party may, under Articles 123-124 of the Turkish Code of Obligations, request that the breach be remedied within an appropriate period; otherwise, the agreement may be terminated without compensation.",
        ],
      },
      {
        title: "Article 9 - Confidentiality and KVKK",
        paragraphs: [
          "The Service Provider undertakes to keep personal data, premises information, and trade secrets learned under this agreement confidential during the agreement term and for 3 (three) years after its termination. Personal data will be processed within the framework of Law No. 6698 on the Protection of Personal Data. In this scope, an Information Notice has also been presented to the Service Recipient.",
        ],
      },
      {
        title: "Article 10 - Dispute Resolution",
        paragraphs: [
          "For disputes that may arise from this agreement, the parties will first seek negotiation. The Service Recipient acting as a consumer may apply to the Consumer Arbitration Committee under Law No. 6502 on Consumer Protection. For other disputes, Istanbul Courts and Enforcement Offices are authorized; Turkish law applies.",
        ],
      },
      {
        title: "Article 11 - Effectiveness",
        paragraphs: [
          "This agreement enters into force on the date it is signed by the parties. It is prepared in 2 (two) copies, one copy remaining with each party. For matters not included in the agreement, the Turkish Code of Obligations and relevant legislation apply.",
        ],
      },
    ],
    signatures: [
      {
        title: "Service Provider",
        fields: [
          { label: "Company Name", value: "HI CLEAN" },
          { label: "Authorized Person", value: "HAMZA YUSUFOĞLU" },
          { label: "Date", value: "Determined before service" },
          { label: "Signature / Stamp", value: "Completed before service" },
        ],
      },
      {
        title: "Service Recipient",
        fields: [
          { label: "Name-Surname / Title", value: "Details entered in the request form" },
          {
            label: "T.C. Identity No",
            value: "Shared before service if required",
          },
          { label: "Date", value: "Determined before service" },
          { label: "Signature", value: "Completed before service" },
        ],
      },
    ],
    finalNote: "This agreement has been read, understood, and signed by the parties.",
  },
} satisfies Record<Locale, ServiceAgreementContent>;
