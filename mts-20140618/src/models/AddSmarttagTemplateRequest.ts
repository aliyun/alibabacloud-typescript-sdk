// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class AddSmarttagTemplateRequest extends $dara.Model {
  /**
   * @remarks
   * The analysis types. You can select multiple types and separate them with commas (,). The following types are supported: 
   * > Make sure that the file to be analyzed contains the results of the selected analysis types. Otherwise, the query result may be empty. For example, if you select ocr as the analysis type but the uploaded image does not contain OCR results, an empty result is returned.
   * 
   * - **ocr**: recognizes labels from text in images.
   * - **asr**: recognizes labels from audio speech.
   * - **classification**: video categorization.
   * - **shows**: recognizes TV shows in videos.
   * - **face**: recognizes faces in videos or images.
   * - **role**: recognizes character roles in videos.
   * - **object**: recognizes objects in videos.
   * - **tvstation**: recognizes TV station logos in videos.
   * - **action**: recognizes action events in videos.
   * - **emotion**: recognizes facial expressions in videos.
   * - **landmark**: recognizes landmarks in videos.
   * - **scene**: recognizes scenarios in videos.
   * - **movieIp**: recognizes movie IPs in videos. This type is currently supported only in the China (Beijing) region.
   * - **subtitle**: caption fetch feature.
   * 
   * The mapping between analysis types and billable items is as follows:
   * 
   * > Fees are generated for the analysis types enabled by configuring the smart tagging feature through this operation. For billing standards, see [Billable items](https://help.aliyun.com/document_detail/299952.html).
   * 
   * - Video categorization and structured labels: All analysis types except face, ocr, and asr belong to this billable item. Fees are not accumulated.
   * - Video face recognition: enabled when face is selected.
   * - Video text recognition labels: enabled when ocr is selected.
   * - Video speech recognition labels: enabled when asr is selected.
   * 
   * This parameter is required.
   * 
   * @example
   * ocr
   */
  analyseTypes?: string;
  /**
   * @remarks
   * The IDs of the face libraries used for recognition. You can select multiple IDs and separate them with commas (,). You can specify system face library IDs and custom face library IDs. The system face library IDs are as follows:
   * 
   * - **celebrity**: celebrities.
   * - **politician**: political figures.
   * - **sensitive**: sensitive figures.
   * 
   * For custom face library IDs, see [Register custom faces](https://help.aliyun.com/document_detail/187777.html).
   * 
   * @example
   * celebrity
   */
  faceCategoryIds?: string;
  /**
   * @remarks
   * The parameters of the face algorithm in JSON string format. Currently, you can adjust the face detection threshold and face recognition threshold.
   * 
   * - **faceDetThreshold**: the face detection threshold. The default value is 0.999. This parameter takes effect only for unknown face analysis.
   * 
   * - **faceRegThreshold**: the face recognition threshold. The default value is 0.9.
   * 
   * @example
   * { "faceDetThreshold":0.999, "faceRegThreshold":0.9 }
   */
  faceCustomParamsConfig?: string;
  /**
   * @remarks
   * The industry of the file to be analyzed. Default value: **common** (general industry). Select an appropriate industry so that the system can match the algorithm combinations suitable for the industry in the background. Valid values: 
   * 
   * - **microVideo**: short video industry.
   * - **common**: general industry.
   * 
   * This parameter is required.
   * 
   * @example
   * common
   */
  industry?: string;
  /**
   * @remarks
   * Specifies whether to set the template as the default template. If the template is set as the default template and no transcoding template is specified during transcoding, the default template is used. Valid values: **true** and **false**. Default value: **false**. An Alibaba Cloud account can have only one default template. An error is reported if you set multiple default templates.
   * 
   * @example
   * true
   */
  isDefault?: boolean;
  /**
   * @remarks
   * The keyword tag configuration. The **type** field specifies the part-of-speech categories. You can select multiple categories and separate them with commas (,). The following categories are supported:
   * 
   * - **name**: person name.
   * 
   * - **location**: location name.
   * 
   * - **organization**: organization name.
   * 
   * - **other**: other.
   * 
   * > If KeywordConfig is not passed, the Keyword field is invalid (not a JSON string), KeywordsConfig does not contain the type field, or the type field is invalid, keywords of all types are returned by default.
   * 
   * @example
   * "type": "name,location,organization,other" }
   */
  keywordConfig?: string;
  /**
   * @remarks
   * The scope of knowledge graph information fields recognized in the returned tag results in Smart Tagging 2.0 and 2.0-custom modes. For more information about knowledge graph information, see [Knowledge graph fields in smart tagging operations](https://help.aliyun.com/document_detail/356383.html). If this parameter is not specified, is empty, or is invalid (not a JSON string), the following fields are returned by default:
   * 
   * - movie:
   * 
   *     - name: the IP name.
   * 
   *     - alias: the IP alias.
   *     - chnl: the category.
   *     - genre: the genre.
   *     - country: the producing country or region.
   *     - language: the language.
   *     - releaseYear: the release year.
   * 
   * - music:
   * 
   *     - songName: the song name.
   *     - artistName: the artist name.
   *     - artistArea: the region of the artist, such as Chinese, Japanese, Korean, European and American, or other.
   *     - albumName: the album name.
   * 
   * - person:
   * 
   *     - name: the name.
   *     - gender: the gender.
   *     - citizenship: the citizenship.
   *     - occupation: the occupation.
   *     - classification: the classification.
   *     - nationality: the nationality.
   *     - birthPlace: the birthplace.
   *     - birthDate: the birth date.
   * 
   * - landmark:
   *     - name: the name.
   *     - nameEn: the English name.
   *     - description: the description.
   *     - address: the address.
   * 
   * - item:
   * 
   *     - brandName: the brand name.
   *     - finegrainName: the fine-grained description.
   * 
   * @example
   * { "movie":"name,alias,chnl,genre", "music":"songName,artistName", "person":"name,gender" }
   */
  knowledgeConfig?: string;
  /**
   * @remarks
   * The IDs of the custom tag libraries used for recognition. You can select multiple IDs and separate them with commas (,).
   * 
   * @example
   * ab***cd,ef***hi
   */
  labelCustomCategoryIds?: string;
  /**
   * @remarks
   * The parameter settings for additional custom label libraries. Currently, only threshold settings are supported.
   * {"threshold": xxx}
   * 
   * @example
   * {"threshold": 0.4}
   */
  labelCustomParamsConfig?: string;
  /**
   * @remarks
   * The tagging type. The following types are supported:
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
   * The smart tagging version. Default value: 1.0. Valid values:
   * 
   * - 1.0: Smart Tagging 1.0.
   * 
   * - 2.0: Smart Tagging 2.0 (CPV tags).
   * 
   * - 2.0-custom: Smart Tagging 2.0-custom (custom model for CPV tags).
   * 
   * @example
   * 1.0
   */
  labelVersion?: string;
  /**
   * @remarks
   * The IDs of the landmark libraries used for recognition. You can select multiple IDs and separate them with commas (,). You can specify system landmark library IDs and custom landmark library IDs. The system landmark library IDs are as follows:
   * 
   * - common: general.
   * 
   * For custom landmark library IDs, see [Register custom entity photos](https://help.aliyun.com/document_detail/451182.html).
   * 
   * @example
   * common
   */
  landmarkGroupIds?: string;
  /**
   * @remarks
   * The IDs of the object libraries used for recognition. You can select multiple IDs and separate them with commas (,). You can specify system object library IDs and custom object library IDs. The system object library IDs are as follows:
   * 
   * - **general**: general.
   * 
   * - **item**: commodities.
   * 
   * - **weapon**: weapons.
   * 
   * - **animal**: animals.
   * 
   * For custom object library IDs, see [Register custom entities](https://help.aliyun.com/document_detail/451180.html).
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
   * The scenarios of the file to be analyzed. Select appropriate scenarios so that the system can match the applicable algorithm combinations in the background. Valid values:
   * 
   * - **search**: search scenario.
   * - **recommend**: recommendation scenario.
   * 
   * - Default value: **search**.
   * 
   * This parameter is required.
   * 
   * @example
   * search
   */
  scene?: string;
  /**
   * @remarks
   * The smart tagging template configuration, passed as a JSON string. Configuration items include the industry, scenarios, and analysis types. The passed configuration items overwrite the corresponding original configurations in the template.
   * 
   * @example
   * {"Industry":"common","Scene":"search","AnalyseTypes":"ocr,asr,nlp"}
   */
  templateConfig?: string;
  /**
   * @remarks
   * The custom template name. The name can contain Chinese and English characters and must be up to 120 characters in length.
   * 
   * This parameter is required.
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
      labelCustomCategoryIds: 'LabelCustomCategoryIds',
      labelCustomParamsConfig: 'LabelCustomParamsConfig',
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
      labelCustomCategoryIds: 'string',
      labelCustomParamsConfig: 'string',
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

