// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class InitializeRequest extends $dara.Model {
  /**
   * @remarks
   * <warning>This feature is not supported by the **Web SDK**. To use this feature, refer to the App SDK integration guide.</warning>
   * 
   * Specifies whether to enable strict face quality detection. Valid values:
   * - Y: Enable (default).
   * - N: Disable.
   * 
   * @example
   * N
   */
  appQualityCheck?: string;
  /**
   * @remarks
   * Specifies whether to enable authoritative identity verification. Currently, this feature applies only to second-generation ID cards in the Chinese mainland. This parameter is an input parameter for IDV products.
   * 
   * @example
   * Y
   */
  authorize?: string;
  /**
   * @remarks
   * The automatic document page classification configuration. This configuration takes effect only when DocType is a country or region code. You can specify the capture pages based on the specific document type code. For documents that are not configured, only the front side is captured.
   * 
   * @example
   * {"BRA01001":"01","BRA01002":"01,02"}
   */
  autoDocPageConfig?: string;
  /**
   * @remarks
   * Specifies whether to enable automatic registration.
   * 
   * @example
   * 0
   */
  autoRegistration?: string;
  /**
   * @remarks
   * The security token used for anti-replay and anti-tampering verification. If this parameter is passed, the CallbackToken field is displayed in the callback URL.
   * 
   * @example
   * 7ca5c68d869344ea8eeb30cdfd544544-6358700
   */
  callbackToken?: string;
  /**
   * @remarks
   * The callback notification URL for authentication results. The default callback request method is GET, and the callback URL must start with https. After the authentication is completed, the platform calls back this URL and automatically adds the transactionId, passed, and subcode fields.
   * 
   * @example
   * https://www.aliyun.com?callbackToken=1000004826&transactionId=shaxxxx&passed=Y&subCode=200
   */
  callbackUrl?: string;
  /**
   * @remarks
   * Specifies whether to enable the adaptive color-changing window border. Valid values:
   * - **Y**: Enable.
   * - **N**: Disable.
   * 
   * @example
   * N
   */
  chameleonFrameEnable?: string;
  /**
   * @remarks
   * Specifies whether to crop the image. This parameter is an input parameter for IDV products.
   * 
   * @example
   * N
   */
  crop?: string;
  /**
   * @remarks
   * The date of birth on the document, in the format of YYMMDD (6 digits).
   * 
   * Required when **MRTDInput = 2**.
   * 
   * @example
   * 900101
   */
  dateOfBirth?: string;
  /**
   * @remarks
   * The expiration date on the document, in the format of YYMMDD (6 digits).
   * 
   * Required when **MRTDInput = 2**.
   * 
   * @example
   * 300101
   */
  dateOfExpiry?: string;
  /**
   * @remarks
   * The real name of the user.
   * 
   * @example
   * John Doe
   */
  docName?: string;
  /**
   * @remarks
   * The document number of the user.
   * 
   * @example
   * 411xxxxxxxxxxx0001
   */
  docNo?: string;
  /**
   * @remarks
   * The custom configuration passed by the customer to specify whether to capture more pages.
   */
  docPageConfig?: string[];
  /**
   * @remarks
   * The photo capture mode for document collection. Valid values:
   * 
   * - manual: Manual capture.
   * - auto: Automatic capture (default).
   * 
   * @example
   * manual
   */
  docScanMode?: string;
  /**
   * @remarks
   * The document type.
   * >For the eKYC_PRO and ID_OCR_MAX solutions, see the official documentation: https://www.alibabacloud.com/help/zh/ekyc/latest/certificate-code-table?spm=a2c63.p38356.help-menu-445633.d_2_8_2_0.279147abwKAWbr
   * 
   * >For the ID_OCR, eKYC, and eYKC_MIN solutions, see the document type list in the official documentation: https://www.alibabacloud.com/help/zh/ekyc/latest/gnhekqy05ni51m4c?spm=a2c63.p38356.help-menu-445633.d_2_3_1_0_0_0.6243244777KoZ7
   * 
   * @example
   * 00000001
   */
  docType?: string;
  /**
   * @remarks
   * Specifies whether to store the evidence video. Valid values:
   * 
   * - N: Not required (default).
   * 
   * - Y: A video of the user\"s face scanning process (a 1 to 2-second video file) is captured during the authentication process and returned through the query API.
   * 
   * > Because video files are large, the system drops video files when the network is unstable to prioritize the transmission of images required for authentication.
   * 
   * @example
   * N
   */
  docVideo?: string;
  /**
   * @remarks
   * The document number.
   * 
   * Required when **MRTDInput = 2**.
   * 
   * @example
   * 610112********0012
   */
  documentNumber?: string;
  /**
   * @remarks
   * Specifies whether the recognition result page is editable during the document OCR recognition phase. Valid values:
   * 
   * - **0**: Not editable.
   * 
   * - **1** (default): Editable.
   * 
   * @example
   * 0
   */
  editOcrResult?: string;
  /**
   * @remarks
   * The Indonesian email address. This field takes effect only when Authorize is set to T.
   * 
   * > 
   * > - This field is required only when the Indonesian data source is enabled.
   * 
   * @example
   * evxxx@imigxxxxx.go.id
   */
  email?: string;
  /**
   * @remarks
   * The experience code.
   * 
   * @example
   * 9be7b7d0180041219e5ab03ac6dab5fb
   */
  experienceCode?: string;
  /**
   * @remarks
   * Specifies whether to return additional face attribute information. Valid values: N: Do not return (default). Y: Return. The result is located in Result.ExtFaceInfo.FaceAttributeInfo.
   * 
   * @example
   * N
   */
  faceAttributeCheck?: string;
  /**
   * @remarks
   * The face databases for comparison.
   * 
   * @example
   * 0e0c34a77f
   */
  faceGroupCodes?: string;
  /**
   * @remarks
   * The Base64-encoded photo. If you choose to pass the face photo by using FacePictureBase64, check the photo size and do not pass an oversized photo.
   * 
   * @example
   * Base64
   */
  facePictureBase64?: string;
  /**
   * @remarks
   * The URL of the face photo. The URL must be a publicly accessible HTTP or HTTPS link.
   * 
   * @example
   * https://****.jpeg
   */
  facePictureUrl?: string;
  /**
   * @remarks
   * The face database for registration.
   * 
   * @example
   * 0e0c34a77f
   */
  faceRegisterGroupCode?: string;
  /**
   * @remarks
   * The face verification threshold.
   * 
   * @example
   * 0.5
   */
  faceVerifyThreshold?: string;
  /**
   * @remarks
   * The quality of the face image. This parameter is an input parameter for IDV products.
   * 
   * @example
   * Y
   */
  idFaceQuality?: string;
  /**
   * @remarks
   * Specifies whether to enable document anti-spoofing detection. This parameter is an input parameter for IDV products.
   * 
   * @example
   * Y
   */
  idSpoof?: string;
  /**
   * @remarks
   * The custom OCR quality detection threshold mode. Valid values:
   * - **0**: Standard mode.
   * - **1**: Strict mode.
   * - **2**: Loose mode.
   * - **3** (default): Disable quality detection.
   * 
   * @example
   * 0
   */
  idThreshold?: string;
  /**
   * @remarks
   * The forced centering configuration. Specifies whether to intercept when an off-center face is detected on the client. Valid values:
   * 
   * - Y: Intercept. The client prompts the user to scan their face again.
   * - N (default): Do not intercept. The largest face in the scanning frame is sent to the server for security detection.
   * 
   * @example
   * Y
   */
  isForceFaceCentered?: string;
  /**
   * @remarks
   * The language configuration. This parameter is an input parameter for IDV products.
   * 
   * @example
   * en
   */
  languageConfig?: string;
  /**
   * @remarks
   * The input source for MRTD verification parameters. This parameter is required to decrypt information when NFC reads the document chip information. Valid values:
   * 
   * - **0**: User input.
   * 
   * - **1**: OCR reading.
   * 
   * - **2**: API input.
   * 
   * @example
   * 0
   */
  MRTDInput?: string;
  /**
   * @remarks
   * The custom unique business identifier on the merchant side, used for subsequent troubleshooting. It supports a combination of letters and digits, with a maximum length of 32 characters. Make sure the value is unique.
   * 
   * @example
   * e0c34a***353888
   */
  merchantBizId?: string;
  /**
   * @remarks
   * A custom user ID or another identifier that can identify a specific user, such as a phone number or email address. Desensitize the value of this field in advance, such as by hashing the value.
   * 
   * @example
   * 1221****6543
   */
  merchantUserId?: string;
  /**
   * @remarks
   * The MetaInfo environment parameter, which must be obtained through the client SDK.
   * 
   * @example
   * {\"bioMetaInfo\":\"4.1.0:2916352,0\",\"deviceType\":\"web\",\"ua\":\"Mozilla/5.0 (Macintosh
   */
  metaInfo?: string;
  /**
   * @remarks
   * The Indonesian phone number. The format must be verified (starting with +62, followed by 9 to 11 digits). This field takes effect only when Authorize is set to T.
   * 
   * > 
   * > - This field is required only when the Indonesian data source is enabled.
   * 
   * @example
   * +6281293671234
   */
  mobile?: string;
  /**
   * @remarks
   * The type of liveness detection to perform. Valid values:
   * 
   * - **LIVENESS** (default): Blink liveness detection.
   * 
   * - **PHOTINUS_LIVENESS**: Dual detection of blink liveness and photinus liveness.
   * 
   * > 
   * > - For supported SDK versions, see [SDK release notes](https://www.alibabacloud.com/help/zh/ekyc/latest/sdk-publishing-record?spm=a2c63.p38356.0.i99).
   * > - Dual detection of photinus liveness is not supported on the PC client.
   * 
   * @example
   * PHOTINUS_LIVENESS
   */
  model?: string;
  /**
   * @remarks
   * Specifies whether to intercept when multiple faces are detected on the client. Valid values:
   * 
   * - Y: Intercept. The client prompts the user to scan their face again.
   * - N (default): Do not intercept. The largest face in the scanning frame is sent to the server for security detection.
   * 
   * @example
   * Y
   */
  needMultiFaceCheck?: string;
  /**
   * @remarks
   * Specifies whether to enable OCR. This parameter is an input parameter for IDV products.
   * 
   * @example
   * Y
   */
  ocr?: string;
  /**
   * @remarks
   * Specifies whether to return additional standardized format fields for OCR recognition. Valid values:
   * 
   * - 0: No (default).
   * 
   * - 1: Yes.
   * 
   * @example
   * 0
   */
  ocrValueStandard?: string;
  /**
   * @remarks
   * The capture page configuration. Separate multiple pages with commas. Valid values:
   * - **01**: The portrait side of the document.
   * 
   * - **01,02**: The portrait side and the back side of the document.
   * 
   * > When this value is set to 01,02, only Chinese ID cards and Vietnamese ID cards are currently supported.
   * 
   * @example
   * 01
   */
  pages?: string;
  /**
   * @remarks
   * Specifies whether to allow degraded processing when compatibility issues occur during mobile H5 authentication. Valid values:
   * 
   * - **url** (default): Degradation is supported. The page displays the authentication URL. Users can copy the URL to open it or switch browsers to continue authentication.
   * 
   * - **keep**: Degradation is not supported. The system directly returns the error cause and ends the authentication flow.
   * 
   * 
   * > 
   * > - This switch is not supported on the PC client.
   * > - If the business scenario uses an embedded web page in an app for authentication, set this parameter to keep to disable URL degradation.
   * 
   * @example
   * url
   */
  procedurePriority?: string;
  /**
   * @remarks
   * The product solution to be integrated.
   * >For more information, see the official documentation: https://www.alibabacloud.com/help/zh/ekyc/latest/product-introduction?spm=a2c63.p38356.0.i1
   * 
   * @example
   * eKYC
   */
  productCode?: string;
  /**
   * @remarks
   * The sequence orchestration for document and face verification. Valid values:
   * 
   * - DOC_FACE (default)
   * - FACE_DOC
   * 
   * Note: This parameter is required only when ProductCode is set to KYC_GLOBAL.
   * 
   * @example
   * DOC_FACE
   */
  productFlow?: string;
  /**
   * @remarks
   * The number of duplicate faces returned.
   * 
   * @example
   * 1
   */
  returnFaces?: string;
  /**
   * @remarks
   * The client-side callback URL.
   * 
   * @example
   * http*****
   */
  returnUrl?: string;
  /**
   * @remarks
   * Specifies whether to save the face picture.
   * 
   * @example
   * 0
   */
  saveFacePicture?: string;
  /**
   * @remarks
   * The scenario code. This parameter is an input parameter for IDV products.
   * 
   * @example
   * 123****123
   */
  sceneCode?: string;
  /**
   * @remarks
   * The pattern that represents different security levels of the authentication flow. Valid values:
   * 
   * - 01: Normal pattern (default).
   * - 02: safe mode. A relatively strict pattern that is active in high-risk scenarios. This parameter is an input parameter for IDV products.
   * 
   * @example
   * 01
   */
  securityLevel?: string;
  /**
   * @remarks
   * Specifies whether to display the album upload entry during the document OCR recognition phase. Valid values:
   * 
   * - **1**: Display (default).
   * 
   * - **0**: Do not display.
   * 
   * @example
   * 1
   */
  showAlbumIcon?: string;
  /**
   * @remarks
   * Specifies whether to display the guide page. Valid values:
   * 
   * - **1**: Display (default).
   * 
   * - **0**: Do not display.
   * 
   * @example
   * 1
   */
  showGuidePage?: string;
  /**
   * @remarks
   * Specifies whether to display the recognition result page during the document OCR recognition phase. Valid values:
   * 
   * - **1**: Display (default).
   * 
   * - **0**: Do not display.
   * 
   * @example
   * 1
   */
  showOcrResult?: string;
  /**
   * @remarks
   * The custom UI configuration. Convert your custom UI configuration into a JSON string based on the configuration template, and pass it through this API. For more information, see [Customize IDV UI styles](https://www.alibabacloud.com/help/zh/ekyc/latest/idv-kyc-custom-skin?spm=a2c63.p38356.0.i60).
   * 
   * @example
   * {
   *   "guidepage:": {****}, 
   *   "ocrPage": {****},
   *   "ocrResultPage": [****],
   *   "facePage": {****},
   * }
   */
  styleConfig?: string;
  /**
   * @remarks
   * The Base64-encoded portrait photo.
   * 
   * @example
   * base64
   */
  targetFacePicture?: string;
  /**
   * @remarks
   * The URL of the portrait photo. The URL must be a publicly accessible HTTP or HTTPS link.
   * 
   * @example
   * https://www.xxxxx.com/1.jpg
   */
  targetFacePictureUrl?: string;
  /**
   * @remarks
   * The custom action pool configuration for liveness detection.
   * This parameter is required when Model is set to TEMPLATE.
   * Configuration rules: Separate multiple action codes with commas. Best Practices: Include at least one frontal face action (such as blinking), and keep the total number of actions to a maximum of 3.
   * Action code lookup table:
   * 
   * - Blink: 01
   * - Open Mouth: 02
   * - Shake Head Left: 03
   * - Shake Head Right: 04
   * - Move Farther: 05
   * - Move Closer: 06
   * - Photinus: 07
   * 
   * @example
   * 01,02,07
   */
  templateConfig?: string;
  /**
   * @remarks
   * **[Deprecated]** Random mode is no longer recommended. This field is deprecated.
   * 
   * @example
   * 2
   */
  templateRanCount?: string;
  /**
   * @remarks
   * The execution sequence of liveness detection actions in TemplateConfig.
   * This parameter is required when Model is set to TEMPLATE.
   * 
   * - Seq: Execute from left to right in the sequence configured in TemplateConfig.
   * 
   * @example
   * Seq
   */
  templateType?: string;
  /**
   * @remarks
   * Specifies whether to use the current face to overwrite the existing face when MerchantUserId already exists during automatic registration. Valid values: Y: Overwrite. N: Do not overwrite and return that the UserId already exists.
   * 
   * @example
   * N
   */
  updateFaceIfUserExists?: string;
  /**
   * @remarks
   * Specifies whether to enable NFC verification when **DocType** is set to 01000000 (global passport). Valid values:
   * - **Y**: Enable.
   * - **N**: Disable.
   * 
   * @example
   * N
   */
  useNFC?: string;
  /**
   * @remarks
   * The type of verification.
   * 
   * @example
   * 0
   */
  verifyModel?: string;
  static names(): { [key: string]: string } {
    return {
      appQualityCheck: 'AppQualityCheck',
      authorize: 'Authorize',
      autoDocPageConfig: 'AutoDocPageConfig',
      autoRegistration: 'AutoRegistration',
      callbackToken: 'CallbackToken',
      callbackUrl: 'CallbackUrl',
      chameleonFrameEnable: 'ChameleonFrameEnable',
      crop: 'Crop',
      dateOfBirth: 'DateOfBirth',
      dateOfExpiry: 'DateOfExpiry',
      docName: 'DocName',
      docNo: 'DocNo',
      docPageConfig: 'DocPageConfig',
      docScanMode: 'DocScanMode',
      docType: 'DocType',
      docVideo: 'DocVideo',
      documentNumber: 'DocumentNumber',
      editOcrResult: 'EditOcrResult',
      email: 'Email',
      experienceCode: 'ExperienceCode',
      faceAttributeCheck: 'FaceAttributeCheck',
      faceGroupCodes: 'FaceGroupCodes',
      facePictureBase64: 'FacePictureBase64',
      facePictureUrl: 'FacePictureUrl',
      faceRegisterGroupCode: 'FaceRegisterGroupCode',
      faceVerifyThreshold: 'FaceVerifyThreshold',
      idFaceQuality: 'IdFaceQuality',
      idSpoof: 'IdSpoof',
      idThreshold: 'IdThreshold',
      isForceFaceCentered: 'IsForceFaceCentered',
      languageConfig: 'LanguageConfig',
      MRTDInput: 'MRTDInput',
      merchantBizId: 'MerchantBizId',
      merchantUserId: 'MerchantUserId',
      metaInfo: 'MetaInfo',
      mobile: 'Mobile',
      model: 'Model',
      needMultiFaceCheck: 'NeedMultiFaceCheck',
      ocr: 'Ocr',
      ocrValueStandard: 'OcrValueStandard',
      pages: 'Pages',
      procedurePriority: 'ProcedurePriority',
      productCode: 'ProductCode',
      productFlow: 'ProductFlow',
      returnFaces: 'ReturnFaces',
      returnUrl: 'ReturnUrl',
      saveFacePicture: 'SaveFacePicture',
      sceneCode: 'SceneCode',
      securityLevel: 'SecurityLevel',
      showAlbumIcon: 'ShowAlbumIcon',
      showGuidePage: 'ShowGuidePage',
      showOcrResult: 'ShowOcrResult',
      styleConfig: 'StyleConfig',
      targetFacePicture: 'TargetFacePicture',
      targetFacePictureUrl: 'TargetFacePictureUrl',
      templateConfig: 'TemplateConfig',
      templateRanCount: 'TemplateRanCount',
      templateType: 'TemplateType',
      updateFaceIfUserExists: 'UpdateFaceIfUserExists',
      useNFC: 'UseNFC',
      verifyModel: 'VerifyModel',
    };
  }

  static types(): { [key: string]: any } {
    return {
      appQualityCheck: 'string',
      authorize: 'string',
      autoDocPageConfig: 'string',
      autoRegistration: 'string',
      callbackToken: 'string',
      callbackUrl: 'string',
      chameleonFrameEnable: 'string',
      crop: 'string',
      dateOfBirth: 'string',
      dateOfExpiry: 'string',
      docName: 'string',
      docNo: 'string',
      docPageConfig: { 'type': 'array', 'itemType': 'string' },
      docScanMode: 'string',
      docType: 'string',
      docVideo: 'string',
      documentNumber: 'string',
      editOcrResult: 'string',
      email: 'string',
      experienceCode: 'string',
      faceAttributeCheck: 'string',
      faceGroupCodes: 'string',
      facePictureBase64: 'string',
      facePictureUrl: 'string',
      faceRegisterGroupCode: 'string',
      faceVerifyThreshold: 'string',
      idFaceQuality: 'string',
      idSpoof: 'string',
      idThreshold: 'string',
      isForceFaceCentered: 'string',
      languageConfig: 'string',
      MRTDInput: 'string',
      merchantBizId: 'string',
      merchantUserId: 'string',
      metaInfo: 'string',
      mobile: 'string',
      model: 'string',
      needMultiFaceCheck: 'string',
      ocr: 'string',
      ocrValueStandard: 'string',
      pages: 'string',
      procedurePriority: 'string',
      productCode: 'string',
      productFlow: 'string',
      returnFaces: 'string',
      returnUrl: 'string',
      saveFacePicture: 'string',
      sceneCode: 'string',
      securityLevel: 'string',
      showAlbumIcon: 'string',
      showGuidePage: 'string',
      showOcrResult: 'string',
      styleConfig: 'string',
      targetFacePicture: 'string',
      targetFacePictureUrl: 'string',
      templateConfig: 'string',
      templateRanCount: 'string',
      templateType: 'string',
      updateFaceIfUserExists: 'string',
      useNFC: 'string',
      verifyModel: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.docPageConfig)) {
      $dara.Model.validateArray(this.docPageConfig);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

