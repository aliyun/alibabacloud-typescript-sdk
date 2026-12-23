// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class VideoModerationResultResponseBodyDataAudioResultAudioSummarys extends $dara.Model {
  /**
   * @remarks
   * The label description.
   * 
   * @example
   * Suspected prohibited content
   */
  description?: string;
  /**
   * @remarks
   * The video audio tag.
   * 
   * @example
   * profanity
   */
  label?: string;
  /**
   * @remarks
   * The number of times the tag appears.
   * 
   * @example
   * 8
   */
  labelSum?: number;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      label: 'Label',
      labelSum: 'LabelSum',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      label: 'string',
      labelSum: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class VideoModerationResultResponseBodyDataAudioResultSliceDetailsResultCustomizedHit extends $dara.Model {
  /**
   * @remarks
   * The custom keywords.
   * 
   * @example
   * fxxk
   */
  keyWords?: string;
  /**
   * @remarks
   * The name of the custom library.
   * 
   * @example
   * Backup dictionary 02
   */
  libName?: string;
  static names(): { [key: string]: string } {
    return {
      keyWords: 'KeyWords',
      libName: 'LibName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      keyWords: 'string',
      libName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class VideoModerationResultResponseBodyDataAudioResultSliceDetailsResultRiskPositions extends $dara.Model {
  /**
   * @remarks
   * The end position.
   * 
   * @example
   * 3
   */
  endPos?: number;
  /**
   * @remarks
   * The detected sensitive word.
   * 
   * @example
   * fxxk
   */
  riskWord?: string;
  /**
   * @remarks
   * The start position.
   * 
   * @example
   * 0
   */
  startPos?: number;
  static names(): { [key: string]: string } {
    return {
      endPos: 'EndPos',
      riskWord: 'RiskWord',
      startPos: 'StartPos',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endPos: 'number',
      riskWord: 'string',
      startPos: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class VideoModerationResultResponseBodyDataAudioResultSliceDetailsResult extends $dara.Model {
  /**
   * @remarks
   * The confidence level.
   * 
   * @example
   * 99.9
   */
  confidence?: number;
  /**
   * @remarks
   * The list of matched custom libraries.
   */
  customizedHit?: VideoModerationResultResponseBodyDataAudioResultSliceDetailsResultCustomizedHit[];
  /**
   * @remarks
   * The description.
   * 
   * @example
   * Suspected prohibited content
   */
  description?: string;
  /**
   * @remarks
   * The label.
   * 
   * @example
   * profanity
   */
  label?: string;
  /**
   * @remarks
   * The risk level.
   * 
   * @example
   * high
   */
  riskLevel?: string;
  /**
   * @remarks
   * The list of risk positions.
   */
  riskPositions?: VideoModerationResultResponseBodyDataAudioResultSliceDetailsResultRiskPositions[];
  /**
   * @remarks
   * The matched risk content.
   * 
   * @example
   * fxxk
   */
  riskWords?: string;
  static names(): { [key: string]: string } {
    return {
      confidence: 'Confidence',
      customizedHit: 'CustomizedHit',
      description: 'Description',
      label: 'Label',
      riskLevel: 'RiskLevel',
      riskPositions: 'RiskPositions',
      riskWords: 'RiskWords',
    };
  }

  static types(): { [key: string]: any } {
    return {
      confidence: 'number',
      customizedHit: { 'type': 'array', 'itemType': VideoModerationResultResponseBodyDataAudioResultSliceDetailsResultCustomizedHit },
      description: 'string',
      label: 'string',
      riskLevel: 'string',
      riskPositions: { 'type': 'array', 'itemType': VideoModerationResultResponseBodyDataAudioResultSliceDetailsResultRiskPositions },
      riskWords: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.customizedHit)) {
      $dara.Model.validateArray(this.customizedHit);
    }
    if(Array.isArray(this.riskPositions)) {
      $dara.Model.validateArray(this.riskPositions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class VideoModerationResultResponseBodyDataAudioResultSliceDetails extends $dara.Model {
  /**
   * @remarks
   * The label description.
   * 
   * @example
   * Suspected prohibited content
   */
  descriptions?: string;
  /**
   * @remarks
   * The end time of the segment, in seconds.
   * 
   * @example
   * 30
   */
  endTime?: number;
  /**
   * @remarks
   * The end timestamp.
   * 
   * @example
   * 1685245261939
   */
  endTimestamp?: number;
  /**
   * @remarks
   * The extended field.
   * 
   * @example
   * {\"consoleProduct\":\"slbnext\"}
   */
  extend?: string;
  /**
   * @remarks
   * The matched violation labels.
   * 
   * @example
   * porn
   */
  labels?: string;
  /**
   * @remarks
   * The text detection result.
   */
  result?: VideoModerationResultResponseBodyDataAudioResultSliceDetailsResult[];
  /**
   * @remarks
   * The risk level. This value is returned based on the configured high and low risk scores. Valid values:
   * 
   * - high: High risk.
   * 
   * - medium: Medium risk.
   *  
   * - low: Low risk.
   * 
   *  - none: No risk detected.
   * 
   * @example
   * high
   */
  riskLevel?: string;
  /**
   * @remarks
   * The details of the matched risks.
   * 
   * @example
   * ""
   */
  riskTips?: string;
  /**
   * @remarks
   * The matched risk keywords.
   * 
   * @example
   * ""
   */
  riskWords?: string;
  /**
   * @remarks
   * The risk score. Default range: 0 to 99.
   * 
   * @example
   * 5
   */
  score?: number;
  /**
   * @remarks
   * The start time of the segment, in seconds.
   * 
   * @example
   * 0
   */
  startTime?: number;
  /**
   * @remarks
   * The start timestamp, accurate to milliseconds.
   * 
   * @example
   * 1659935002123
   */
  startTimestamp?: number;
  /**
   * @remarks
   * The transcribed text of the audio for the segment.
   * 
   * @example
   * The weather is really nice today
   */
  text?: string;
  /**
   * @remarks
   * The temporary URL of the audio file for the segment.
   * 
   * @example
   * http://xxxx.abc.img
   */
  url?: string;
  static names(): { [key: string]: string } {
    return {
      descriptions: 'Descriptions',
      endTime: 'EndTime',
      endTimestamp: 'EndTimestamp',
      extend: 'Extend',
      labels: 'Labels',
      result: 'Result',
      riskLevel: 'RiskLevel',
      riskTips: 'RiskTips',
      riskWords: 'RiskWords',
      score: 'Score',
      startTime: 'StartTime',
      startTimestamp: 'StartTimestamp',
      text: 'Text',
      url: 'Url',
    };
  }

  static types(): { [key: string]: any } {
    return {
      descriptions: 'string',
      endTime: 'number',
      endTimestamp: 'number',
      extend: 'string',
      labels: 'string',
      result: { 'type': 'array', 'itemType': VideoModerationResultResponseBodyDataAudioResultSliceDetailsResult },
      riskLevel: 'string',
      riskTips: 'string',
      riskWords: 'string',
      score: 'number',
      startTime: 'number',
      startTimestamp: 'number',
      text: 'string',
      url: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.result)) {
      $dara.Model.validateArray(this.result);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class VideoModerationResultResponseBodyDataAudioResult extends $dara.Model {
  /**
   * @remarks
   * The summary of audio tags.
   */
  audioSummarys?: VideoModerationResultResponseBodyDataAudioResultAudioSummarys[];
  /**
   * @remarks
   * The risk level. This value is returned based on the configured high and low risk scores. Valid values:
   * 
   * - high: High risk.
   * 
   * - medium: Medium risk.
   *  
   * - low: Low risk.
   * 
   *  - none: No risk detected.
   * 
   * @example
   * high
   */
  riskLevel?: string;
  /**
   * @remarks
   * The list of audio segments.
   */
  sliceDetails?: VideoModerationResultResponseBodyDataAudioResultSliceDetails[];
  static names(): { [key: string]: string } {
    return {
      audioSummarys: 'AudioSummarys',
      riskLevel: 'RiskLevel',
      sliceDetails: 'SliceDetails',
    };
  }

  static types(): { [key: string]: any } {
    return {
      audioSummarys: { 'type': 'array', 'itemType': VideoModerationResultResponseBodyDataAudioResultAudioSummarys },
      riskLevel: 'string',
      sliceDetails: { 'type': 'array', 'itemType': VideoModerationResultResponseBodyDataAudioResultSliceDetails },
    };
  }

  validate() {
    if(Array.isArray(this.audioSummarys)) {
      $dara.Model.validateArray(this.audioSummarys);
    }
    if(Array.isArray(this.sliceDetails)) {
      $dara.Model.validateArray(this.sliceDetails);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class VideoModerationResultResponseBodyDataCoverResultResultsAigcData extends $dara.Model {
  /**
   * @remarks
   * The comprehensive large model forgery detection analysis report.
   * 
   * @example
   * #### General AIGC detection analysis
   * - **Tool rating**: Low (0.152)
   * - **AI visible watermark**: None
   * - **Visual key points**: The cover composition is natural, the lighting is consistent, and no structural distortions or logic faults common in AIGC are observed.
   */
  explain?: string;
  static names(): { [key: string]: string } {
    return {
      explain: 'Explain',
    };
  }

  static types(): { [key: string]: any } {
    return {
      explain: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class VideoModerationResultResponseBodyDataCoverResultResultsCustomImage extends $dara.Model {
  /**
   * @remarks
   * The ID of the matched custom image.
   * 
   * @example
   * 12345678
   */
  imageId?: string;
  /**
   * @remarks
   * The ID of the custom library.
   * 
   * @example
   * 1234
   */
  libId?: string;
  static names(): { [key: string]: string } {
    return {
      imageId: 'ImageId',
      libId: 'LibId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      imageId: 'string',
      libId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class VideoModerationResultResponseBodyDataCoverResultResultsLogoDataLocation extends $dara.Model {
  /**
   * @remarks
   * The height of the recognition area in pixels.
   * 
   * @example
   * 120
   */
  h?: number;
  /**
   * @remarks
   * The W value of the coordinate point.
   * 
   * @example
   * 100
   */
  w?: number;
  /**
   * @remarks
   * The distance from the top-left corner of the recognition area to the y-axis in pixels, with the top-left corner of the image as the coordinate origin.
   * 
   * @example
   * 100
   */
  x?: number;
  /**
   * @remarks
   * The distance from the top-left corner of the identified area to the x-axis, with the top-left corner of the image as the origin. Unit: pixels.
   * 
   * @example
   * 80
   */
  y?: number;
  static names(): { [key: string]: string } {
    return {
      h: 'H',
      w: 'W',
      x: 'X',
      y: 'Y',
    };
  }

  static types(): { [key: string]: any } {
    return {
      h: 'number',
      w: 'number',
      x: 'number',
      y: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class VideoModerationResultResponseBodyDataCoverResultResultsLogoDataLogo extends $dara.Model {
  /**
   * @remarks
   * The confidence score of the value.
   * 
   * @example
   * 99
   */
  confidence?: number;
  /**
   * @remarks
   * The label.
   * 
   * @example
   * pt_logotoSocialNetwork
   */
  label?: string;
  /**
   * @remarks
   * The display name of the service.
   * 
   * @example
   * Tiktok
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      confidence: 'Confidence',
      label: 'Label',
      name: 'Name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      confidence: 'number',
      label: 'string',
      name: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class VideoModerationResultResponseBodyDataCoverResultResultsLogoData extends $dara.Model {
  /**
   * @remarks
   * The location information of the identified figure.
   */
  location?: VideoModerationResultResponseBodyDataCoverResultResultsLogoDataLocation;
  /**
   * @remarks
   * The confidence score, which ranges from 0 to 100 and is rounded to two decimal places.
   */
  logo?: VideoModerationResultResponseBodyDataCoverResultResultsLogoDataLogo[];
  static names(): { [key: string]: string } {
    return {
      location: 'Location',
      logo: 'Logo',
    };
  }

  static types(): { [key: string]: any } {
    return {
      location: VideoModerationResultResponseBodyDataCoverResultResultsLogoDataLocation,
      logo: { 'type': 'array', 'itemType': VideoModerationResultResponseBodyDataCoverResultResultsLogoDataLogo },
    };
  }

  validate() {
    if(this.location && typeof (this.location as any).validate === 'function') {
      (this.location as any).validate();
    }
    if(Array.isArray(this.logo)) {
      $dara.Model.validateArray(this.logo);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class VideoModerationResultResponseBodyDataCoverResultResultsPublicFigureLocation extends $dara.Model {
  /**
   * @remarks
   * The height of the text area. Unit: pixels.
   * 
   * @example
   * 20
   */
  h?: number;
  /**
   * @remarks
   * The W value of the coordinate point.
   * 
   * @example
   * 20
   */
  w?: number;
  /**
   * @remarks
   * The distance from the top-left corner of the face area to the y-axis in pixels, with the top-left corner of the image as the coordinate origin.
   * 
   * @example
   * 20
   */
  x?: number;
  /**
   * @remarks
   * The distance from the upper-left corner of the text area to the x-axis, with the upper-left corner of the image as the origin. Unit: pixels.
   * 
   * @example
   * 20
   */
  y?: number;
  static names(): { [key: string]: string } {
    return {
      h: 'H',
      w: 'W',
      x: 'X',
      y: 'Y',
    };
  }

  static types(): { [key: string]: any } {
    return {
      h: 'number',
      w: 'number',
      x: 'number',
      y: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class VideoModerationResultResponseBodyDataCoverResultResultsPublicFigure extends $dara.Model {
  /**
   * @remarks
   * The code of the recognized public figure.
   * 
   * @example
   * xxx001
   */
  figureId?: string;
  /**
   * @remarks
   * The name of the identified figure.
   * 
   * @example
   * Zhang San
   */
  figureName?: string;
  /**
   * @remarks
   * The distance from the top-left corner of the identified area to the x-axis, with the top-left corner of the image as the origin. Unit: pixels.
   */
  location?: VideoModerationResultResponseBodyDataCoverResultResultsPublicFigureLocation[];
  static names(): { [key: string]: string } {
    return {
      figureId: 'FigureId',
      figureName: 'FigureName',
      location: 'Location',
    };
  }

  static types(): { [key: string]: any } {
    return {
      figureId: 'string',
      figureName: 'string',
      location: { 'type': 'array', 'itemType': VideoModerationResultResponseBodyDataCoverResultResultsPublicFigureLocation },
    };
  }

  validate() {
    if(Array.isArray(this.location)) {
      $dara.Model.validateArray(this.location);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class VideoModerationResultResponseBodyDataCoverResultResultsResult extends $dara.Model {
  /**
   * @remarks
   * The confidence level of the label.
   * 
   * @example
   * 100
   */
  confidence?: number;
  /**
   * @remarks
   * The label description.
   * 
   * @example
   * Politics-related
   */
  description?: string;
  /**
   * @remarks
   * The label.
   * 
   * @example
   * politics
   */
  label?: string;
  static names(): { [key: string]: string } {
    return {
      confidence: 'Confidence',
      description: 'Description',
      label: 'Label',
    };
  }

  static types(): { [key: string]: any } {
    return {
      confidence: 'number',
      description: 'string',
      label: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class VideoModerationResultResponseBodyDataCoverResultResultsVlContent extends $dara.Model {
  /**
   * @remarks
   * The output text of the foundation model.
   * 
   * @example
   * The image displays a normal landscape with no violating content detected
   */
  outputText?: string;
  static names(): { [key: string]: string } {
    return {
      outputText: 'OutputText',
    };
  }

  static types(): { [key: string]: any } {
    return {
      outputText: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class VideoModerationResultResponseBodyDataCoverResultResults extends $dara.Model {
  /**
   * @remarks
   * Reserved field 1.
   */
  aigcData?: VideoModerationResultResponseBodyDataCoverResultResultsAigcData;
  /**
   * @remarks
   * The list of hits in the custom image library.
   */
  customImage?: VideoModerationResultResponseBodyDataCoverResultResultsCustomImage[];
  /**
   * @remarks
   * The logo information.
   */
  logoData?: VideoModerationResultResponseBodyDataCoverResultResultsLogoData[];
  /**
   * @remarks
   * The code of the recognized public figure.
   */
  publicFigure?: VideoModerationResultResponseBodyDataCoverResultResultsPublicFigure[];
  /**
   * @remarks
   * The description corresponding to the label.
   */
  result?: VideoModerationResultResponseBodyDataCoverResultResultsResult[];
  /**
   * @remarks
   * The service.
   * 
   * @example
   * videoAigcDetector
   */
  service?: string;
  /**
   * @remarks
   * The text line and coordinate information.
   * 
   * @example
   * {"ocrData":["Text in the image"]}
   */
  textInImage?: { [key: string]: any };
  /**
   * @remarks
   * The foundation model results.
   */
  vlContent?: VideoModerationResultResponseBodyDataCoverResultResultsVlContent;
  static names(): { [key: string]: string } {
    return {
      aigcData: 'AigcData',
      customImage: 'CustomImage',
      logoData: 'LogoData',
      publicFigure: 'PublicFigure',
      result: 'Result',
      service: 'Service',
      textInImage: 'TextInImage',
      vlContent: 'VlContent',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aigcData: VideoModerationResultResponseBodyDataCoverResultResultsAigcData,
      customImage: { 'type': 'array', 'itemType': VideoModerationResultResponseBodyDataCoverResultResultsCustomImage },
      logoData: { 'type': 'array', 'itemType': VideoModerationResultResponseBodyDataCoverResultResultsLogoData },
      publicFigure: { 'type': 'array', 'itemType': VideoModerationResultResponseBodyDataCoverResultResultsPublicFigure },
      result: { 'type': 'array', 'itemType': VideoModerationResultResponseBodyDataCoverResultResultsResult },
      service: 'string',
      textInImage: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      vlContent: VideoModerationResultResponseBodyDataCoverResultResultsVlContent,
    };
  }

  validate() {
    if(this.aigcData && typeof (this.aigcData as any).validate === 'function') {
      (this.aigcData as any).validate();
    }
    if(Array.isArray(this.customImage)) {
      $dara.Model.validateArray(this.customImage);
    }
    if(Array.isArray(this.logoData)) {
      $dara.Model.validateArray(this.logoData);
    }
    if(Array.isArray(this.publicFigure)) {
      $dara.Model.validateArray(this.publicFigure);
    }
    if(Array.isArray(this.result)) {
      $dara.Model.validateArray(this.result);
    }
    if(this.textInImage) {
      $dara.Model.validateMap(this.textInImage);
    }
    if(this.vlContent && typeof (this.vlContent as any).validate === 'function') {
      (this.vlContent as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class VideoModerationResultResponseBodyDataCoverResult extends $dara.Model {
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * 404
   */
  errorCode?: number;
  /**
   * @remarks
   * The error message for incremental data migration failure.
   * 
   * @example
   * image url is invalid
   */
  errorMessage?: string;
  /**
   * @remarks
   * The risk labels.
   */
  results?: VideoModerationResultResponseBodyDataCoverResultResults[];
  /**
   * @remarks
   * The risk level.
   * 
   * @example
   * medium
   */
  riskLevel?: string;
  /**
   * @remarks
   * The status.
   * 
   * @example
   * Success
   */
  status?: string;
  static names(): { [key: string]: string } {
    return {
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      results: 'Results',
      riskLevel: 'RiskLevel',
      status: 'Status',
    };
  }

  static types(): { [key: string]: any } {
    return {
      errorCode: 'number',
      errorMessage: 'string',
      results: { 'type': 'array', 'itemType': VideoModerationResultResponseBodyDataCoverResultResults },
      riskLevel: 'string',
      status: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.results)) {
      $dara.Model.validateArray(this.results);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class VideoModerationResultResponseBodyDataExtAigcDataAIGC extends $dara.Model {
  /**
   * @remarks
   * The code or name of the service provider, which is used to identify the content producer.
   * 
   * @example
   * 001191******M000100Y43
   */
  contentProducer?: string;
  /**
   * @remarks
   * The name, ID, or code of the distribution platform. For services that provide artificial intelligence generated or synthesized content, this value can be the same as ContentProducer.
   * 
   * @example
   * 001191******M000100Y43
   */
  contentPropagator?: string;
  /**
   * @remarks
   * Indicates whether the content is generated by AI. Valid values:
   * 
   * - 1: The content is generated or synthesized through artificial intelligence content generation.
   * 
   * - 2: (Distribution platforms only) The content may be generated or synthesized by artificial intelligence.
   * 
   * - 3: (Distribution platforms only) The content is suspected to be generated or synthesized through artificial intelligence content generation.
   * 
   * @example
   * 1
   */
  label?: string;
  /**
   * @remarks
   * The content production ID, which is a unique identifier used by the production platform to trace the synthesized content.
   * 
   * @example
   * 123******456
   */
  produceID?: string;
  /**
   * @remarks
   * The content propagation ID, which is a unique identifier assigned by the distribution platform to the distributed generated or synthesized content.
   * 
   * @example
   * 123******456
   */
  propagateID?: string;
  /**
   * @remarks
   * The reserved field. This field can store information used by the generative synthesis service provider to independently carry out security protection and protect the integrity of the content and identifiers. Key information can be securely stored and verified through a hash mechanism based on ContentProducer and ProduceID.
   * 
   * @example
   * d41d**********427e
   */
  reservedCode1?: string;
  /**
   * @remarks
   * The reserved field. This field can store information used by the content distribution service provider to independently carry out security protection and protect the integrity of the content and identifiers. Key information can be securely stored and verified through a hash mechanism based on ContentProducer and ProduceID.
   * 
   * @example
   * d41d**********427e
   */
  reservedCode2?: string;
  static names(): { [key: string]: string } {
    return {
      contentProducer: 'ContentProducer',
      contentPropagator: 'ContentPropagator',
      label: 'Label',
      produceID: 'ProduceID',
      propagateID: 'PropagateID',
      reservedCode1: 'ReservedCode1',
      reservedCode2: 'ReservedCode2',
    };
  }

  static types(): { [key: string]: any } {
    return {
      contentProducer: 'string',
      contentPropagator: 'string',
      label: 'string',
      produceID: 'string',
      propagateID: 'string',
      reservedCode1: 'string',
      reservedCode2: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class VideoModerationResultResponseBodyDataExtAigcData extends $dara.Model {
  /**
   * @remarks
   * The AIGC metadata.
   */
  AIGC?: VideoModerationResultResponseBodyDataExtAigcDataAIGC;
  /**
   * @remarks
   * The detection results.
   * 
   * @example
   * None
   */
  result?: string;
  static names(): { [key: string]: string } {
    return {
      AIGC: 'AIGC',
      result: 'Result',
    };
  }

  static types(): { [key: string]: any } {
    return {
      AIGC: VideoModerationResultResponseBodyDataExtAigcDataAIGC,
      result: 'string',
    };
  }

  validate() {
    if(this.AIGC && typeof (this.AIGC as any).validate === 'function') {
      (this.AIGC as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class VideoModerationResultResponseBodyDataExt extends $dara.Model {
  /**
   * @remarks
   * The AIGC metadata detection results.
   */
  aigcData?: VideoModerationResultResponseBodyDataExtAigcData;
  static names(): { [key: string]: string } {
    return {
      aigcData: 'AigcData',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aigcData: VideoModerationResultResponseBodyDataExtAigcData,
    };
  }

  validate() {
    if(this.aigcData && typeof (this.aigcData as any).validate === 'function') {
      (this.aigcData as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class VideoModerationResultResponseBodyDataFrameResultFrameSummarys extends $dara.Model {
  /**
   * @remarks
   * The description of the Label field.
   * 
   * @example
   * No risk detected
   */
  description?: string;
  /**
   * @remarks
   * The video frame tag.
   * 
   * @example
   * violent_armedForces
   */
  label?: string;
  /**
   * @remarks
   * The number of times the tag appears.
   * 
   * @example
   * 8
   */
  labelSum?: number;
  static names(): { [key: string]: string } {
    return {
      description: 'Description',
      label: 'Label',
      labelSum: 'LabelSum',
    };
  }

  static types(): { [key: string]: any } {
    return {
      description: 'string',
      label: 'string',
      labelSum: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class VideoModerationResultResponseBodyDataFrameResultFramesResultsAigcData extends $dara.Model {
  /**
   * @remarks
   * The detailed explanation.
   * 
   * @example
   * #### General AIGC detection analysis
   * - **Tool rating**: Low (0.152)
   * - **AI visible watermark**: None
   * - **Visual key points**: The document layout is standard, the font rendering is normal, and no structural distortions or logic faults common in AIGC are observed.
   */
  explain?: string;
  static names(): { [key: string]: string } {
    return {
      explain: 'Explain',
    };
  }

  static types(): { [key: string]: any } {
    return {
      explain: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class VideoModerationResultResponseBodyDataFrameResultFramesResultsCustomImage extends $dara.Model {
  /**
   * @remarks
   * The ID of the matched custom image.
   * 
   * @example
   * 1234
   */
  imageId?: string;
  /**
   * @remarks
   * The ID of the matched custom image library.
   * 
   * @example
   * 12345678
   */
  libId?: string;
  static names(): { [key: string]: string } {
    return {
      imageId: 'ImageId',
      libId: 'LibId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      imageId: 'string',
      libId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class VideoModerationResultResponseBodyDataFrameResultFramesResultsLogoDataLocation extends $dara.Model {
  /**
   * @remarks
   * The height of the text area. Unit: pixels.
   * 
   * @example
   * 111
   */
  h?: number;
  /**
   * @remarks
   * The width of the text area. Unit: pixels.
   * 
   * @example
   * 111
   */
  w?: number;
  /**
   * @remarks
   * The distance from the upper-left corner of the text area to the y-axis, with the upper-left corner of the image as the origin. Unit: pixels.
   * 
   * @example
   * 111
   */
  x?: number;
  /**
   * @remarks
   * The distance from the upper-left corner of the text area to the x-axis, with the upper-left corner of the image as the origin. Unit: pixels.
   * 
   * @example
   * 222
   */
  y?: number;
  static names(): { [key: string]: string } {
    return {
      h: 'H',
      w: 'W',
      x: 'X',
      y: 'Y',
    };
  }

  static types(): { [key: string]: any } {
    return {
      h: 'number',
      w: 'number',
      x: 'number',
      y: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class VideoModerationResultResponseBodyDataFrameResultFramesResultsLogoDataLogo extends $dara.Model {
  /**
   * @remarks
   * The confidence score, which ranges from 0 to 100 and is rounded to two decimal places.
   * 
   * @example
   * 99
   */
  confidence?: number;
  /**
   * @remarks
   * The matched label.
   * 
   * @example
   * pt_logotoSocialNetwork
   */
  label?: string;
  /**
   * @remarks
   * The name of the logo.
   * 
   * @example
   * ** Satellite TV
   */
  name?: string;
  static names(): { [key: string]: string } {
    return {
      confidence: 'confidence',
      label: 'label',
      name: 'name',
    };
  }

  static types(): { [key: string]: any } {
    return {
      confidence: 'number',
      label: 'string',
      name: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class VideoModerationResultResponseBodyDataFrameResultFramesResultsLogoData extends $dara.Model {
  /**
   * @remarks
   * The text line and coordinate information.
   */
  location?: VideoModerationResultResponseBodyDataFrameResultFramesResultsLogoDataLocation;
  /**
   * @remarks
   * The logo information.
   */
  logo?: VideoModerationResultResponseBodyDataFrameResultFramesResultsLogoDataLogo[];
  static names(): { [key: string]: string } {
    return {
      location: 'Location',
      logo: 'Logo',
    };
  }

  static types(): { [key: string]: any } {
    return {
      location: VideoModerationResultResponseBodyDataFrameResultFramesResultsLogoDataLocation,
      logo: { 'type': 'array', 'itemType': VideoModerationResultResponseBodyDataFrameResultFramesResultsLogoDataLogo },
    };
  }

  validate() {
    if(this.location && typeof (this.location as any).validate === 'function') {
      (this.location as any).validate();
    }
    if(Array.isArray(this.logo)) {
      $dara.Model.validateArray(this.logo);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class VideoModerationResultResponseBodyDataFrameResultFramesResultsPublicFigureLocation extends $dara.Model {
  /**
   * @remarks
   * The height.
   * 
   * @example
   * 222
   */
  h?: number;
  /**
   * @remarks
   * The width.
   * 
   * @example
   * 111
   */
  w?: number;
  /**
   * @remarks
   * The X-coordinate of the starting point.
   * 
   * @example
   * 111
   */
  x?: number;
  /**
   * @remarks
   * The Y-coordinate of the starting point.
   * 
   * @example
   * 222
   */
  y?: number;
  static names(): { [key: string]: string } {
    return {
      h: 'H',
      w: 'W',
      x: 'X',
      y: 'Y',
    };
  }

  static types(): { [key: string]: any } {
    return {
      h: 'number',
      w: 'number',
      x: 'number',
      y: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class VideoModerationResultResponseBodyDataFrameResultFramesResultsPublicFigure extends $dara.Model {
  /**
   * @remarks
   * The code of the recognized public figure.
   * 
   * @example
   * xxx001
   */
  figureId?: string;
  /**
   * @remarks
   * The name of the recognized public figure.
   * 
   * @example
   * Zhang San
   */
  figureName?: string;
  /**
   * @remarks
   * The location of the recognized public figure.
   */
  location?: VideoModerationResultResponseBodyDataFrameResultFramesResultsPublicFigureLocation[];
  static names(): { [key: string]: string } {
    return {
      figureId: 'FigureId',
      figureName: 'FigureName',
      location: 'Location',
    };
  }

  static types(): { [key: string]: any } {
    return {
      figureId: 'string',
      figureName: 'string',
      location: { 'type': 'array', 'itemType': VideoModerationResultResponseBodyDataFrameResultFramesResultsPublicFigureLocation },
    };
  }

  validate() {
    if(Array.isArray(this.location)) {
      $dara.Model.validateArray(this.location);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class VideoModerationResultResponseBodyDataFrameResultFramesResultsResult extends $dara.Model {
  /**
   * @remarks
   * The confidence score, which ranges from 0 to 100 and is rounded to two decimal places.
   * 
   * @example
   * 50
   */
  confidence?: number;
  /**
   * @remarks
   * The description of the Label field.
   * 
   * @example
   * No risk detected
   */
  description?: string;
  /**
   * @remarks
   * The classification of the detection result.
   * 
   * @example
   * bloody
   */
  label?: string;
  static names(): { [key: string]: string } {
    return {
      confidence: 'Confidence',
      description: 'Description',
      label: 'Label',
    };
  }

  static types(): { [key: string]: any } {
    return {
      confidence: 'number',
      description: 'string',
      label: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class VideoModerationResultResponseBodyDataFrameResultFramesResultsVlContent extends $dara.Model {
  /**
   * @remarks
   * The output text of the foundation model.
   * 
   * @example
   * in the picture XXX
   */
  outputText?: string;
  static names(): { [key: string]: string } {
    return {
      outputText: 'OutputText',
    };
  }

  static types(): { [key: string]: any } {
    return {
      outputText: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class VideoModerationResultResponseBodyDataFrameResultFramesResults extends $dara.Model {
  /**
   * @remarks
   * The AIGC detection results.
   */
  aigcData?: VideoModerationResultResponseBodyDataFrameResultFramesResultsAigcData;
  /**
   * @remarks
   * The information about the matched custom image library, returned when a custom image library is matched.
   */
  customImage?: VideoModerationResultResponseBodyDataFrameResultFramesResultsCustomImage[];
  /**
   * @remarks
   * The logo information, returned when the video contains a logo.
   */
  logoData?: VideoModerationResultResponseBodyDataFrameResultFramesResultsLogoData[];
  /**
   * @remarks
   * The code of the recognized public figure, returned when the video contains a specific public figure.
   */
  publicFigure?: VideoModerationResultResponseBodyDataFrameResultFramesResultsPublicFigure[];
  /**
   * @remarks
   * The details of the matched results.
   */
  result?: VideoModerationResultResponseBodyDataFrameResultFramesResultsResult[];
  /**
   * @remarks
   * The image moderation service type.
   * 
   * @example
   * tonalityImprove
   */
  service?: string;
  /**
   * @remarks
   * The text information in the matched image.
   * 
   * @example
   * {"OcrDatas":["Great Wall ORA"]}
   */
  textInImage?: { [key: string]: any };
  /**
   * @remarks
   * The foundation model results.
   */
  vlContent?: VideoModerationResultResponseBodyDataFrameResultFramesResultsVlContent;
  static names(): { [key: string]: string } {
    return {
      aigcData: 'AigcData',
      customImage: 'CustomImage',
      logoData: 'LogoData',
      publicFigure: 'PublicFigure',
      result: 'Result',
      service: 'Service',
      textInImage: 'TextInImage',
      vlContent: 'VlContent',
    };
  }

  static types(): { [key: string]: any } {
    return {
      aigcData: VideoModerationResultResponseBodyDataFrameResultFramesResultsAigcData,
      customImage: { 'type': 'array', 'itemType': VideoModerationResultResponseBodyDataFrameResultFramesResultsCustomImage },
      logoData: { 'type': 'array', 'itemType': VideoModerationResultResponseBodyDataFrameResultFramesResultsLogoData },
      publicFigure: { 'type': 'array', 'itemType': VideoModerationResultResponseBodyDataFrameResultFramesResultsPublicFigure },
      result: { 'type': 'array', 'itemType': VideoModerationResultResponseBodyDataFrameResultFramesResultsResult },
      service: 'string',
      textInImage: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      vlContent: VideoModerationResultResponseBodyDataFrameResultFramesResultsVlContent,
    };
  }

  validate() {
    if(this.aigcData && typeof (this.aigcData as any).validate === 'function') {
      (this.aigcData as any).validate();
    }
    if(Array.isArray(this.customImage)) {
      $dara.Model.validateArray(this.customImage);
    }
    if(Array.isArray(this.logoData)) {
      $dara.Model.validateArray(this.logoData);
    }
    if(Array.isArray(this.publicFigure)) {
      $dara.Model.validateArray(this.publicFigure);
    }
    if(Array.isArray(this.result)) {
      $dara.Model.validateArray(this.result);
    }
    if(this.textInImage) {
      $dara.Model.validateMap(this.textInImage);
    }
    if(this.vlContent && typeof (this.vlContent as any).validate === 'function') {
      (this.vlContent as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class VideoModerationResultResponseBodyDataFrameResultFrames extends $dara.Model {
  /**
   * @remarks
   * The frame capture offset.
   * 
   * @example
   * 338
   */
  offset?: number;
  /**
   * @remarks
   * The details of the frame detection results.
   */
  results?: VideoModerationResultResponseBodyDataFrameResultFramesResults[];
  /**
   * @remarks
   * The risk level. This value is returned based on the configured high and low risk scores. Valid values:
   * 
   * - high: High risk.
   * 
   * - medium: Medium risk.
   *  
   * - low: Low risk.
   * 
   *  - none: No risk detected.
   * 
   * @example
   * high
   */
  riskLevel?: string;
  /**
   * @remarks
   * The temporary access URL of the captured frame image.
   * 
   * @example
   * http://xxxx.abc.jpg
   */
  tempUrl?: string;
  /**
   * @remarks
   * The absolute timestamp. Unit: milliseconds.
   * 
   * @example
   * 1684559739000
   */
  timestamp?: number;
  static names(): { [key: string]: string } {
    return {
      offset: 'Offset',
      results: 'Results',
      riskLevel: 'RiskLevel',
      tempUrl: 'TempUrl',
      timestamp: 'Timestamp',
    };
  }

  static types(): { [key: string]: any } {
    return {
      offset: 'number',
      results: { 'type': 'array', 'itemType': VideoModerationResultResponseBodyDataFrameResultFramesResults },
      riskLevel: 'string',
      tempUrl: 'string',
      timestamp: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.results)) {
      $dara.Model.validateArray(this.results);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class VideoModerationResultResponseBodyDataFrameResult extends $dara.Model {
  /**
   * @remarks
   * The number of result frames.
   * 
   * @example
   * 10
   */
  frameNum?: number;
  /**
   * @remarks
   * The summary of video frame tags.
   */
  frameSummarys?: VideoModerationResultResponseBodyDataFrameResultFrameSummarys[];
  /**
   * @remarks
   * The information about the video frames that contain matched tags.
   */
  frames?: VideoModerationResultResponseBodyDataFrameResultFrames[];
  /**
   * @remarks
   * The risk level. This value is returned based on the configured high and low risk scores. Valid values:
   * 
   * - high: High risk.
   * 
   * - medium: Medium risk.
   *  
   * - low: Low risk.
   * 
   *  - none: No risk detected.
   * 
   * @example
   * high
   */
  riskLevel?: string;
  static names(): { [key: string]: string } {
    return {
      frameNum: 'FrameNum',
      frameSummarys: 'FrameSummarys',
      frames: 'Frames',
      riskLevel: 'RiskLevel',
    };
  }

  static types(): { [key: string]: any } {
    return {
      frameNum: 'number',
      frameSummarys: { 'type': 'array', 'itemType': VideoModerationResultResponseBodyDataFrameResultFrameSummarys },
      frames: { 'type': 'array', 'itemType': VideoModerationResultResponseBodyDataFrameResultFrames },
      riskLevel: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.frameSummarys)) {
      $dara.Model.validateArray(this.frameSummarys);
    }
    if(Array.isArray(this.frames)) {
      $dara.Model.validateArray(this.frames);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class VideoModerationResultResponseBodyDataTitleResultResultCustomizedHit extends $dara.Model {
  /**
   * @remarks
   * The custom keywords.
   * 
   * @example
   * fxxk
   */
  keyWords?: string;
  /**
   * @remarks
   * The name of the custom library.
   * 
   * @example
   * Sample image library
   */
  libName?: string;
  static names(): { [key: string]: string } {
    return {
      keyWords: 'KeyWords',
      libName: 'LibName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      keyWords: 'string',
      libName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class VideoModerationResultResponseBodyDataTitleResultResultRiskPositions extends $dara.Model {
  /**
   * @remarks
   * The end position.
   * 
   * @example
   * 3
   */
  endPos?: number;
  /**
   * @remarks
   * The detected sensitive word.
   * 
   * @example
   * fxxk
   */
  riskWord?: string;
  /**
   * @remarks
   * The start position.
   * 
   * @example
   * 0
   */
  startPos?: number;
  static names(): { [key: string]: string } {
    return {
      endPos: 'EndPos',
      riskWord: 'RiskWord',
      startPos: 'StartPos',
    };
  }

  static types(): { [key: string]: any } {
    return {
      endPos: 'number',
      riskWord: 'string',
      startPos: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class VideoModerationResultResponseBodyDataTitleResultResult extends $dara.Model {
  /**
   * @remarks
   * The confidence level.
   * 
   * @example
   * 50
   */
  confidence?: number;
  /**
   * @remarks
   * The list of matched custom libraries.
   */
  customizedHit?: VideoModerationResultResponseBodyDataTitleResultResultCustomizedHit[];
  /**
   * @remarks
   * The description.
   * 
   * @example
   * Suspected prohibited content
   */
  description?: string;
  /**
   * @remarks
   * The label.
   * 
   * @example
   * porn
   */
  label?: string;
  /**
   * @remarks
   * The risk level.
   * 
   * @example
   * none
   */
  riskLevel?: string;
  /**
   * @remarks
   * The list of risk positions.
   */
  riskPositions?: VideoModerationResultResponseBodyDataTitleResultResultRiskPositions[];
  /**
   * @remarks
   * The matched risk content.
   * 
   * @example
   * fxxk
   */
  riskWords?: string;
  static names(): { [key: string]: string } {
    return {
      confidence: 'Confidence',
      customizedHit: 'CustomizedHit',
      description: 'Description',
      label: 'Label',
      riskLevel: 'RiskLevel',
      riskPositions: 'RiskPositions',
      riskWords: 'RiskWords',
    };
  }

  static types(): { [key: string]: any } {
    return {
      confidence: 'number',
      customizedHit: { 'type': 'array', 'itemType': VideoModerationResultResponseBodyDataTitleResultResultCustomizedHit },
      description: 'string',
      label: 'string',
      riskLevel: 'string',
      riskPositions: { 'type': 'array', 'itemType': VideoModerationResultResponseBodyDataTitleResultResultRiskPositions },
      riskWords: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.customizedHit)) {
      $dara.Model.validateArray(this.customizedHit);
    }
    if(Array.isArray(this.riskPositions)) {
      $dara.Model.validateArray(this.riskPositions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class VideoModerationResultResponseBodyDataTitleResult extends $dara.Model {
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * 404
   */
  errorCode?: number;
  /**
   * @remarks
   * The safe English error message.
   * 
   * @example
   * content is blank
   */
  errorMessage?: string;
  /**
   * @remarks
   * The text detection result.
   */
  result?: VideoModerationResultResponseBodyDataTitleResultResult[];
  /**
   * @remarks
   * The detection result status.
   * 
   * @example
   * Fail
   */
  status?: string;
  /**
   * @remarks
   * The title detection results.
   * 
   * @example
   * This is a title
   */
  text?: string;
  static names(): { [key: string]: string } {
    return {
      errorCode: 'ErrorCode',
      errorMessage: 'ErrorMessage',
      result: 'Result',
      status: 'Status',
      text: 'Text',
    };
  }

  static types(): { [key: string]: any } {
    return {
      errorCode: 'number',
      errorMessage: 'string',
      result: { 'type': 'array', 'itemType': VideoModerationResultResponseBodyDataTitleResultResult },
      status: 'string',
      text: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.result)) {
      $dara.Model.validateArray(this.result);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class VideoModerationResultResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The audio moderation segment results for the video.
   */
  audioResult?: VideoModerationResultResponseBodyDataAudioResult;
  /**
   * @remarks
   * The cover result.
   */
  coverResult?: VideoModerationResultResponseBodyDataCoverResult;
  /**
   * @remarks
   * The value of the dataId parameter passed in the API request. This field is not returned if the parameter is not specified in the request.
   * 
   * @example
   * product_content-2055763
   */
  dataId?: string;
  /**
   * @remarks
   * The extended information.
   */
  ext?: VideoModerationResultResponseBodyDataExt;
  /**
   * @remarks
   * The list of video frame capture results.
   */
  frameResult?: VideoModerationResultResponseBodyDataFrameResult;
  /**
   * @remarks
   * The unique ID of the live stream.
   * 
   * @example
   * liveId
   */
  liveId?: string;
  /**
   * @remarks
   * The manual review task ID.
   * 
   * @example
   * xxxxx-xxxxx
   */
  manualTaskId?: string;
  /**
   * @remarks
   * The risk level. This value is returned based on the configured high and low risk scores. Valid values:
   * 
   * - high: High risk.
   * 
   * - medium: Medium risk.
   *  
   * - low: Low risk.
   * 
   *  - none: No risk detected.
   * 
   * @example
   * high
   */
  riskLevel?: string;
  /**
   * @remarks
   * The task ID.
   * 
   * @example
   * xxxxx-xxxxx
   */
  taskId?: string;
  /**
   * @remarks
   * The title detection results.
   */
  titleResult?: VideoModerationResultResponseBodyDataTitleResult;
  static names(): { [key: string]: string } {
    return {
      audioResult: 'AudioResult',
      coverResult: 'CoverResult',
      dataId: 'DataId',
      ext: 'Ext',
      frameResult: 'FrameResult',
      liveId: 'LiveId',
      manualTaskId: 'ManualTaskId',
      riskLevel: 'RiskLevel',
      taskId: 'TaskId',
      titleResult: 'TitleResult',
    };
  }

  static types(): { [key: string]: any } {
    return {
      audioResult: VideoModerationResultResponseBodyDataAudioResult,
      coverResult: VideoModerationResultResponseBodyDataCoverResult,
      dataId: 'string',
      ext: VideoModerationResultResponseBodyDataExt,
      frameResult: VideoModerationResultResponseBodyDataFrameResult,
      liveId: 'string',
      manualTaskId: 'string',
      riskLevel: 'string',
      taskId: 'string',
      titleResult: VideoModerationResultResponseBodyDataTitleResult,
    };
  }

  validate() {
    if(this.audioResult && typeof (this.audioResult as any).validate === 'function') {
      (this.audioResult as any).validate();
    }
    if(this.coverResult && typeof (this.coverResult as any).validate === 'function') {
      (this.coverResult as any).validate();
    }
    if(this.ext && typeof (this.ext as any).validate === 'function') {
      (this.ext as any).validate();
    }
    if(this.frameResult && typeof (this.frameResult as any).validate === 'function') {
      (this.frameResult as any).validate();
    }
    if(this.titleResult && typeof (this.titleResult as any).validate === 'function') {
      (this.titleResult as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class VideoModerationResultResponseBody extends $dara.Model {
  /**
   * @remarks
   * The return code. A value of 200 indicates success.
   * 
   * @example
   * 200
   */
  code?: number;
  /**
   * @remarks
   * The moderation result data.
   */
  data?: VideoModerationResultResponseBodyData;
  /**
   * @remarks
   * The return message.
   * 
   * @example
   * success finished
   */
  message?: string;
  /**
   * @remarks
   * The ID of the request. This unique identifier is generated by Alibaba Cloud for the request and can be used for troubleshooting.
   * 
   * @example
   * 6CF2815C-C8C7-4A01-B52E-FF6E24F53492
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      data: 'Data',
      message: 'Message',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'number',
      data: VideoModerationResultResponseBodyData,
      message: 'string',
      requestId: 'string',
    };
  }

  validate() {
    if(this.data && typeof (this.data as any).validate === 'function') {
      (this.data as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

