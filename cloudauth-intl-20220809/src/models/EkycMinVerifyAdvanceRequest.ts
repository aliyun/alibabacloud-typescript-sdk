// This file is auto-generated, don't edit it
import { Readable } from 'stream';
import * as $dara from '@darabonba/typescript';


export class EkycMinVerifyAdvanceRequest extends $dara.Model {
  /**
   * @remarks
   * The UNIX timestamp in seconds when the user agreed to share data with the official database. Ensure that a valid timestamp is provided. This parameter is required when Authorize is set to T and DocType is set to IDN01001.
   * 
   * @example
   * 1797653884
   */
  authorizationTime?: string;
  /**
   * @remarks
   * Specifies whether to enable verification against authoritative data sources. Valid values:
   * - T: Enable.
   * - F: Disable. This is the default value.
   * Description:
   * - Applicable ID document types: Chinese resident identity card (CHN01001) and Indonesian ID card (IDN01001). Verification against the Indonesian data source takes effect only when the call node is in the Indonesia region.
   * - Data transmission declaration: Enabling this parameter indicates that you agree to transmit the user\"s name and ID document number to the authoritative data source in the Chinese mainland or Indonesia for consistency verification.
   * - Additional fees: Calls to authoritative data sources incur additional fees. For more information, see Billing overview.
   * - Performance impact: After this parameter is enabled, the response time for Chinese mainland ID cards increases by about 1 to 2 seconds, and the response time for Indonesian ID cards increases by about 10 to 30 seconds. Adjust the timeout settings accordingly.
   * - Verification result: If the verification fails, SubCode returns 202, 207, 214, 215, 216, 217, or other values. For more information, see the description of Result.SubCode authentication result subcodes.
   * 
   * @example
   * T
   */
  authorize?: string;
  /**
   * @remarks
   * [OCR configuration] The type of the ID document. Three input methods are supported:
   * 1. Specify a country or region: Pass a three-letter country encoding. The system automatically categorizes and recognizes the supported ID document types within this scope. Upon successful recognition, the specific ID document encoding (such as CHN, HKG, or GLB) is returned. For country encodings, see Country code abbreviations.
   * 2. Specify a country or region and an ID document category: Pass a three-letter country encoding followed by a two-digit ID document category number (such as MYS01) for automatic categorization and recognition. For ID document category encodings, see ID document type codes.
   * 3. Specify an exact ID document: Pass an 8-digit exact ID document encoding (a three-letter country encoding followed by a five-digit ID document number, such as CHN01001 for a Chinese mainland ID card or IDN01001 for an Indonesian ID card) to accurately recognize whether the ID document meets expectations. For ID document encodings, see the ID document encoding lookup table.
   * Important: Due to regional model limitations, the ID document types supported for recognition vary by region:
   * - Singapore and Hong Kong (China) regions: Support the recognition of ID documents listed in the ID document encoding lookup table.
   * - Indonesia region: Supports only Indonesian ID cards and global passports (IDN01001 and GLB03002).
   * - Malaysia region: Supports only Malaysian ID documents and global passports (MYS01001 to MYS01005, and GLB03002).
   * - The Indonesia and Malaysia regions do not support the automatic categorization patterns (Methods 1 and 2).
   * 
   * @example
   * PHL01001
   */
  docType?: string;
  /**
   * @remarks
   * The email address of the user. This parameter is required when Authorize is set to T and DocType is set to IDN01001. The value must be a valid email address.
   * 
   * @example
   * user@example.com
   */
  email?: string;
  /**
   * @remarks
   * [Face verification configuration] Specifies whether to return additional face attributes. Valid values:
   * - Y: Return.
   * - N: Do not return. This is the default value.
   * For the output result, see Result.ExtFaceInfo.faceAttributeInfo.
   * 
   * @example
   * N
   */
  faceAttributeCheck?: string;
  /**
   * @remarks
   * The Base64-encoded face photo. Specify only one of FacePicture, FacePictureUrl, and FacePictureFile.
   * 
   * @example
   * base64
   */
  facePicture?: string;
  /**
   * @remarks
   * The file path of the face photo. You can obtain the file path by using the OpenAPI file upload feature. Specify only one of FacePicture, FacePictureUrl, and FacePictureFile.
   * 
   * @example
   * InputStream
   */
  facePictureFileObject?: Readable;
  /**
   * @remarks
   * The URL of the face photo. The URL must be an image address that allows public network access. Specify only one of FacePicture, FacePictureUrl, and FacePictureFile.
   * 
   * @example
   * https://digital-face-prod8.oss-cn-hangzhou.aliyuncs.com/1669520556530-expo/default/face/20221127114236530_w3kx2e6t.jpg
   */
  facePictureUrl?: string;
  /**
   * @remarks
   * [Face verification configuration] Specifies whether to enable face quality check for the uploaded photo. Valid values:
   * - Y: Enable.
   * - N: Disable. This is the default value.
   * If enabled, unqualified face photos are directly blocked, and an UnqualifiedPhoto error is returned without billing. This parameter checks only the face photo. The ID document quality is determined during the ID document check phase.
   * 
   * @example
   * Y
   */
  faceQualityCheck?: string;
  /**
   * @remarks
   * The Base64-encoded image of the portrait side of the ID document. Specify only one of IdOcrPicture, IdOcrPictureUrl, and IdOcrPictureFile.
   * 
   * @example
   * base64
   */
  idOcrPicture?: string;
  /**
   * @remarks
   * The file path of the image for the portrait side of the ID document. You can obtain the file path by using the OpenAPI file upload feature. Specify only one of IdOcrPicture, IdOcrPictureUrl, and IdOcrPictureFile.
   * 
   * @example
   * InputStream
   */
  idOcrPictureFileObject?: Readable;
  /**
   * @remarks
   * The URL of the image for the portrait side of the ID document. The URL must be an image address that allows public network access. Specify only one of IdOcrPicture, IdOcrPictureUrl, and IdOcrPictureFile.
   * 
   * @example
   * https://digital-cardocr-prod8.oss-cn-hangzhou.aliyuncs.com/1669520556530-expo/default/face/20221127114236530_w3kx2e6t.jpg
   */
  idOcrPictureUrl?: string;
  /**
   * @remarks
   * [OCR configuration] Specifies whether to enable ID document anti-spoofing check. Valid values:
   * - Y: Enable. This is the default value.
   * - N: Disable.
   * For the output result, see Result.ExtIdInfo.ocrIdInfoData.01.spoofInfo. If this parameter is set to N, spoofResult returns N and spoofType is empty.
   * 
   * @example
   * Y
   */
  idSpoof?: string;
  /**
   * @remarks
   * [OCR configuration] Specifies whether to enable ID document quality check. Valid values:
   * - 1: Enable strict mode.
   * - 2: Enable loose mode. This is the default value.
   * - 3: Disable.
   * 
   * @example
   * 2
   */
  idThreshold?: string;
  /**
   * @remarks
   * The user identifier on the merchant side. The value can be up to 32 characters in length and can contain only letters, digits, underscores (_), and hyphens (-). Desensitize or hash this field in advance.
   * 
   * @example
   * user_0001
   */
  merchantUserId?: string;
  /**
   * @remarks
   * The Indonesian mobile phone number. The format is +62 followed by 9 to 11 digits. This parameter is required when Authorize is set to T and DocType is set to IDN01001.
   * 
   * @example
   * +6281234567890
   */
  mobile?: string;
  /**
   * @remarks
   * [OCR configuration] Specifies whether to return OCR standardized fields. Valid values:
   * - 0: No. This is the default value.
   * - 1: Yes.
   * For the output result, see Result.ExtIdInfo.ocrStandardData. These fields are returned only when the ID document type supports them.
   * 
   * @example
   * 0
   */
  ocrValueStandard?: string;
  static names(): { [key: string]: string } {
    return {
      authorizationTime: 'AuthorizationTime',
      authorize: 'Authorize',
      docType: 'DocType',
      email: 'Email',
      faceAttributeCheck: 'FaceAttributeCheck',
      facePicture: 'FacePicture',
      facePictureFileObject: 'FacePictureFile',
      facePictureUrl: 'FacePictureUrl',
      faceQualityCheck: 'FaceQualityCheck',
      idOcrPicture: 'IdOcrPicture',
      idOcrPictureFileObject: 'IdOcrPictureFile',
      idOcrPictureUrl: 'IdOcrPictureUrl',
      idSpoof: 'IdSpoof',
      idThreshold: 'IdThreshold',
      merchantUserId: 'MerchantUserId',
      mobile: 'Mobile',
      ocrValueStandard: 'OcrValueStandard',
    };
  }

  static types(): { [key: string]: any } {
    return {
      authorizationTime: 'string',
      authorize: 'string',
      docType: 'string',
      email: 'string',
      faceAttributeCheck: 'string',
      facePicture: 'string',
      facePictureFileObject: 'Readable',
      facePictureUrl: 'string',
      faceQualityCheck: 'string',
      idOcrPicture: 'string',
      idOcrPictureFileObject: 'Readable',
      idOcrPictureUrl: 'string',
      idSpoof: 'string',
      idThreshold: 'string',
      merchantUserId: 'string',
      mobile: 'string',
      ocrValueStandard: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

