// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateAtiRegistrantRequest extends $dara.Model {
  /**
   * @remarks
   * The country or region to which the registrant belongs. Specify a two-letter country or region code based on GB/T 2659.1-2022.
   * 
   * This parameter is required.
   * 
   * @example
   * China
   */
  cc?: string;
  /**
   * @remarks
   * The city where the registrant is located. The city name can be up to 255 characters in length. If the country is China, the city name must comply with GB/T 2260-2007.
   * 
   * This parameter is required.
   * 
   * @example
   * Hangzhou
   */
  city?: string;
  /**
   * @remarks
   * Ensures the idempotence of the request. Generate a unique value from your client to ensure that the value is unique across different requests. ClientToken supports only ASCII characters and can be up to 64 characters in length.
   * 
   * > If you do not specify this parameter, the system automatically uses the RequestId of the API request as the ClientToken. The RequestId of each API request may vary.
   * 
   * @example
   * eyJhbGciOiJIUzI1NiIsInR5cC.....
   */
  clientToken?: string;
  /**
   * @remarks
   * The identity document number of the registrant. The number can be up to 50 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * 110123456789122341
   */
  documentCode?: string;
  /**
   * @remarks
   * The Base64-encoded image of the identity document of the registrant. The original file size must be 50 KB to 3 MB.
   * 
   * This parameter is required.
   * 
   * @example
   * Identity document image
   */
  documentImage?: string;
  /**
   * @remarks
   * The type of the identity document of the registrant.
   * | Field | Description |
   * | --- | --- |
   * | SFZ | Resident Identity Card |
   * | HZ | Passport |
   * | ORG | Organization Code Certificate |
   * | YYZZ | Business License |
   * | BDDM | Military Unit Code |
   * | CHNSHXYD | Unified Social Credit Code Certificate of the People\"s Republic of China |
   * | GAJMTX | Mainland Travel Permit for Hong Kong and Macao Residents |
   * | GAJZZ | Residence Permit for Hong Kong and Macao Residents |
   * | GATLYCZD | Approval and Registration Certificate for Resident Representative Offices of Tourism Departments in Hong Kong, Macao, and Taiwan Regions |
   * | GAXWZNDJ | Registration Certificate for Resident Journalist Offices of Hong Kong and Macao News Agencies in the Mainland |
   * | GZJGZY | Notary Public Practice Certificate |
   * | JDDWFW | License for Paid External Services of Military Units |
   * | JGZ | Military Officer Certificate |
   * | JJHFR | Registration Certificate for Foundation Legal Persons |
   * | LSZY | Law Firm Practice License |
   * | MBFQY | Registration Certificate for Private Non-Enterprise Units |
   * | MBXXBX | School Running License for Private Schools |
   * | NCJTJJZZ | Registration Certificate for Rural Collective Economic Organizations |
   * | QTTYDM | Other - Unified Social Credit Code |
   * | SFJD | Judicial Appraisal License |
   * | SHTTFR | Registration Certificate for Social Group Legal Persons |
   * | SHFWJG | Registration Certificate for Social Service Agencies |
   * | SYDWFR | Legal Person Certificate for Public Institutions |
   * | TYDM | Unified Social Credit Code Certificate |
   * | YLJGZY | Medical Institution Practice License |
   * | ZCWYHDJZ | Registration Certificate for Arbitration Commissions |
   * | ZJCS | Registration Certificate for Religious Activity Venues |
   * | BJWSXX | School Running License for Children\"s Schools of Foreign Diplomatic Missions in Beijing |
   * | JWJG | Certificate of Overseas Institution |
   * | JWFZFDBJ | Registration Certificate for Representative Offices of Overseas Non-Governmental Organizations |
   * | WGCZJG | Registration Certificate for Resident Representative Offices of Foreign Enterprises |
   * | WGZHWH | Registration Certificate for Foreign Cultural Centers in China |
   * | WGZHXWJG | Certificate for Foreign News Agencies in China |
   * | WJLSFZ | Foreign Permanent Resident ID Card |
   * | WLCZJG | Approval and Registration Certificate for Resident Representative Offices of Foreign Government Tourism Departments |
   * | QT | Other |
   * 
   * This parameter is required.
   * 
   * @example
   * SFZ
   */
  documentType?: string;
  /**
   * @remarks
   * The email address. The email address can be up to 300 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * example@example.com
   */
  email?: string;
  /**
   * @remarks
   * The name of the registrant. The name can be up to 255 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * John Doe
   */
  name?: string;
  /**
   * @remarks
   * The contact phone number of the registrant. The phone number can be up to 128 characters in length. If the country is China, the area code for non-mobile phone numbers must match the city.
   * 
   * This parameter is required.
   * 
   * @example
   * 13112345678
   */
  phone?: string;
  /**
   * @remarks
   * The province where the registrant is located. The province name can be up to 255 characters in length. If the country is China, the province name must comply with GB/T 2260-2007.
   * 
   * This parameter is required.
   * 
   * @example
   * Zhejiang
   */
  state?: string;
  /**
   * @remarks
   * The street address of the registrant. The address can be up to 255 characters in length.
   * 
   * @example
   * XX District, XX Street
   */
  street?: string;
  static names(): { [key: string]: string } {
    return {
      cc: 'Cc',
      city: 'City',
      clientToken: 'ClientToken',
      documentCode: 'DocumentCode',
      documentImage: 'DocumentImage',
      documentType: 'DocumentType',
      email: 'Email',
      name: 'Name',
      phone: 'Phone',
      state: 'State',
      street: 'Street',
    };
  }

  static types(): { [key: string]: any } {
    return {
      cc: 'string',
      city: 'string',
      clientToken: 'string',
      documentCode: 'string',
      documentImage: 'string',
      documentType: 'string',
      email: 'string',
      name: 'string',
      phone: 'string',
      state: 'string',
      street: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

