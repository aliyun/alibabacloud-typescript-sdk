// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class UpdateSmarttagTemplateRequest extends $dara.Model {
  /**
   * @remarks
   * The analysis types. You can specify multiple types and separate them with commas (,). Valid values:
   * 
   * - **ocr**: recognizes labels from text in images.
   * - **asr**: recognizes labels from audio speech.
   * - **classification**: video categorization.
   * - **shows**: recognizes TV shows in videos.
   * - **face**: recognizes faces in videos.
   * - **role**: recognizes character roles in videos.
   * - **object**: recognizes objects in videos.
   * - **tvstation**: recognizes TV station logos in videos.
   * - **action**: recognizes actions and events in videos.
   * - **emotion**: recognizes facial expressions in videos.
   * - **landmark**: recognizes landmarks in videos.
   * - **scene**: recognizes scenarios in videos.
   * 
   * - **movielp**: recognizes movie IPs in videos.
   * 
   * - **subtitle**: the caption fetch feature.
   * 
   * @example
   * ocr,asr
   */
  analyseTypes?: string;
  /**
   * @remarks
   * The IDs of the face libraries used for recognition. You can specify multiple IDs and separate them with commas (,). You can specify system face library IDs and custom face library IDs. The system face library IDs are as follows:
   * 
   * - **celebrity**: celebrities.
   * - **politician**: politicians.
   * - **sensitive**: sensitive figures.
   * 
   * Default value: **celebrity**, **politician**, and **sensitive**.
   * 
   * > For more information about custom face library IDs, see [Custom face API description](https://help.aliyun.com/document_detail/187777.html).
   * 
   * @example
   * celebrity
   */
  faceCategoryIds?: string;
  /**
   * @remarks
   * The parameters for the face algorithm in JSON string format. Currently, the face detection threshold and face recognition threshold are supported.
   * 
   * - **faceDetThreshold**: the face detection threshold. Default value: 0.999. This parameter takes effect only for unknown face analysis.
   * 
   * - **faceRegThreshold**: the face recognition threshold. Default value: 0.9.
   * 
   * @example
   * { "faceDetThreshold":0.999, "faceRegThreshold":0.9 }
   */
  faceCustomParamsConfig?: string;
  /**
   * @remarks
   * The industry of the file to be analyzed. Default value: **common** (general industry). Select an appropriate industry so that the system can match the algorithm combination applicable to the industry in the background. Valid values: 
   * 
   * - **microVideo**: short video industry.
   * - **common**: general industry.
   * 
   * @example
   * common
   */
  industry?: string;
  /**
   * @remarks
   * Specifies whether the template is the default template. Valid values:
   * 
   * - **true**: yes.
   * - **false**: no.
   * 
   * Default value: **false**. A user can have only one default template.
   * 
   * @example
   * true
   */
  isDefault?: boolean;
  /**
   * @remarks
   * The keyword tag configuration. The type parameter specifies the part-of-speech categories. You can specify multiple categories and separate them with commas (,). Valid values:
   * 
   * - name: person name
   * 
   * - location: location name
   * 
   * - organization: organization name
   * 
   * - other: other
   * 
   * > If KeywordConfig is not passed, the Keyword field is invalid (not a JSON string), KeywordsConfig does not contain the type field, or the type field is invalid, keywords of all types are returned by default.
   * 
   * @example
   * { "type": "name,location,organization,other" }
   */
  keywordConfig?: string;
  /**
   * @remarks
   * The field scope of the knowledge graph information recognized in the returned tag results in Smart Tag 2.0 and 2.0-custom modes. For more information about the knowledge graph, see [Description of knowledge graph fields in smart tag operations](https://help.aliyun.com/document_detail/356383.html). If this parameter is not specified, is empty, or is invalid (not a JSON string), the following fields are returned by default:
   * 
   * - movie:
   * 
   *     - name: IP name
   * 
   *     - alias: IP alias
   *     - chnl: category
   *     - genre: genre
   *     - country: producing country or region
   *     - language: language
   *     - releaseYear: release year
   * 
   * - music:
   * 
   *     - songName: song name
   *     - artistName: artist name
   *     - artistArea: artist region, such as Chinese, Japanese, Korean, European and American, or other
   *     - albumName: album name
   * 
   * - person:
   * 
   *     - name: name
   *     - gender: gender
   *     - citizenship: nationality
   *     - occupation: occupation
   *     - classification: category
   *     - nationality: ethnicity
   *     - birthPlace: birthplace
   *     - birthDate: date of birth
   * 
   * - landmark:
   *     - name: name
   *     - nameEn: English name
   *     - description: description
   *     - address: address
   * 
   * - item:
   * 
   *     - brandName: brand
   *     - finegrainName: fine-grained description
   * 
   * @example
   * { "movie":"name,alias,chnl,genre", "music":"songName,artistName", "person":"name,gender" }
   */
  knowledgeConfig?: string;
  /**
   * @remarks
   * The tagging type. Default value: **auto**. Valid values:
   * 
   * - **auto**: machine tagging.
   * 
   * - **hmi**: human-machine collaboration.
   * 
   * @example
   * hmi
   */
  labelType?: string;
  /**
   * @remarks
   * The smart tag version. Default value: 1.0. Valid values:
   * 
   * - 1.0: Smart Tag 1.0.
   * 
   * - 2.0: Smart Tag 2.0 (CPV tags).
   * 
   * - 2.0-custom: Smart Tag 2.0-custom (custom model for CPV tags).
   * 
   * @example
   * 1.0
   */
  labelVersion?: string;
  /**
   * @remarks
   * The IDs of the landmark libraries used for recognition. You can specify multiple IDs and separate them with commas (,). You can specify system landmark library IDs and custom landmark library IDs. The system landmark library IDs are as follows:
   * 
   * - **common**: general.
   * 
   * - For more information about custom landmark library IDs, see the description of the [Register custom entity photo](https://help.aliyun.com/document_detail/451182.html) operation.
   * 
   * @example
   * common
   */
  landmarkGroupIds?: string;
  /**
   * @remarks
   * The IDs of the object libraries used for recognition. You can specify multiple IDs and separate them with commas (,). You can specify system object library IDs and custom object library IDs. The system object library IDs are as follows:
   * 
   * - **general**: general.
   * 
   * - **item**: commodities.
   * 
   * - **weapon**: weapons.
   * 
   * - **animal**: animals.
   * 
   * - For more information about custom object library IDs, see the description of the [Register custom entity](https://help.aliyun.com/document_detail/451180.html) operation.
   * 
   * @example
   * general,item,weapon,animal
   */
  objectGroupIds?: string;
  ownerAccount?: string;
  ownerId?: number;
  resourceOwnerAccount?: string;
  resourceOwnerId?: number;
  /**
   * @remarks
   * The scenario. Select an appropriate scenario so that the system can match the applicable algorithm combination in the background. Valid values:
   * 
   * - **search**: search scenario.
   * - **recommend**: recommendation scenario.
   * 
   * - Default value: **search**.
   * 
   * @example
   * search
   */
  scene?: string;
  /**
   * @remarks
   * The smart tag template configuration in JSON character string format. Configuration items include the industry, scenarios, and analysis types. The passed configuration items overwrite the corresponding original configurations in the template.
   * 
   * @example
   * {"Industry":"common","Scene":"search","AnalyseTypes":"ocr,asr,nlp"}
   */
  templateConfig?: string;
  /**
   * @remarks
   * The template ID. You can obtain the ID from the response parameters of the [Add template](https://help.aliyun.com/document_detail/187759.html) operation.
   * 
   * This parameter is required.
   * 
   * @example
   * 05de22f255284c7a8d2aab535dde****
   */
  templateId?: string;
  /**
   * @remarks
   * The custom template name. The name can contain Chinese and English characters and must be up to 120 characters in length.
   * 
   * @example
   * template-example-****
   */
  templateName?: string;
  static names(): { [key: string]: string } {
    return {
      analyseTypes: 'AnalyseTypes',
      faceCategoryIds: 'FaceCategoryIds',
      faceCustomParamsConfig: 'FaceCustomParamsConfig',
      industry: 'Industry',
      isDefault: 'IsDefault',
      keywordConfig: 'KeywordConfig',
      knowledgeConfig: 'KnowledgeConfig',
      labelType: 'LabelType',
      labelVersion: 'LabelVersion',
      landmarkGroupIds: 'LandmarkGroupIds',
      objectGroupIds: 'ObjectGroupIds',
      ownerAccount: 'OwnerAccount',
      ownerId: 'OwnerId',
      resourceOwnerAccount: 'ResourceOwnerAccount',
      resourceOwnerId: 'ResourceOwnerId',
      scene: 'Scene',
      templateConfig: 'TemplateConfig',
      templateId: 'TemplateId',
      templateName: 'TemplateName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      analyseTypes: 'string',
      faceCategoryIds: 'string',
      faceCustomParamsConfig: 'string',
      industry: 'string',
      isDefault: 'boolean',
      keywordConfig: 'string',
      knowledgeConfig: 'string',
      labelType: 'string',
      labelVersion: 'string',
      landmarkGroupIds: 'string',
      objectGroupIds: 'string',
      ownerAccount: 'string',
      ownerId: 'number',
      resourceOwnerAccount: 'string',
      resourceOwnerId: 'number',
      scene: 'string',
      templateConfig: 'string',
      templateId: 'string',
      templateName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

