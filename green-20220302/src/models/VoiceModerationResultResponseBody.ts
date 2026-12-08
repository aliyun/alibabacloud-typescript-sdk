// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class VoiceModerationResultResponseBodyDataAudioSummarys extends $dara.Model {
  /**
   * @remarks
   * The description.
   * 
   * @example
   * profanity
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
   * The count.
   * 
   * @example
   * 2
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

export class VoiceModerationResultResponseBodyDataSliceDetailsResultCustomizedHit extends $dara.Model {
  /**
   * @remarks
   * The custom word.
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
   * insultLib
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

export class VoiceModerationResultResponseBodyDataSliceDetailsResultRiskPositions extends $dara.Model {
  /**
   * @remarks
   * The end position.
   * 
   * @example
   * 4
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
   * 1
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

export class VoiceModerationResultResponseBodyDataSliceDetailsResult extends $dara.Model {
  /**
   * @remarks
   * The confidence level.
   * 
   * @example
   * 100.00
   */
  confidence?: number;
  /**
   * @remarks
   * The list of matched custom libraries.
   */
  customizedHit?: VoiceModerationResultResponseBodyDataSliceDetailsResultCustomizedHit[];
  /**
   * @remarks
   * The description.
   * 
   * @example
   * profanity
   */
  description?: string;
  /**
   * @remarks
   * The label.
   * 
   * @example
   * ad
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
  riskPositions?: VoiceModerationResultResponseBodyDataSliceDetailsResultRiskPositions[];
  /**
   * @remarks
   * The matched risk content.
   * 
   * @example
   * Sample risk content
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
      customizedHit: { 'type': 'array', 'itemType': VoiceModerationResultResponseBodyDataSliceDetailsResultCustomizedHit },
      description: 'string',
      label: 'string',
      riskLevel: 'string',
      riskPositions: { 'type': 'array', 'itemType': VoiceModerationResultResponseBodyDataSliceDetailsResultRiskPositions },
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

export class VoiceModerationResultResponseBodyDataSliceDetails extends $dara.Model {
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
   * 10
   */
  endTime?: number;
  /**
   * @remarks
   * The end timestamp of the slice, in milliseconds.
   * 
   * @example
   * 1678854649720
   */
  endTimestamp?: number;
  /**
   * @remarks
   * The extended field.
   * 
   * @example
   * {\"riskWords\":\"Pornographic services\","adNums":"\","riskTips":"Political_figure, Political_red song"}
   */
  extend?: string;
  /**
   * @remarks
   * The matched violation labels.
   * 
   * @example
   * sexual_sounds
   */
  labels?: string;
  /**
   * @remarks
   * The reserved field.
   * 
   * @example
   * {}
   */
  originAlgoResult?: { [key: string]: any };
  /**
   * @remarks
   * The text detection results.
   */
  result?: VoiceModerationResultResponseBodyDataSliceDetailsResult[];
  /**
   * @remarks
   * The risk level. It is returned based on the configured high and low risk scores. Valid values:
   * 
   * - high: High risk.
   * 
   * - medium: Medium risk.
   *  
   * - low: Low risk.
   * 
   * - none: No risk detected.
   * 
   * @example
   * high
   */
  riskLevel?: string;
  /**
   * @remarks
   * The details of the matched risk.
   * 
   * @example
   * Political_figure
   */
  riskTips?: string;
  /**
   * @remarks
   * The matched risk keywords.
   * 
   * @example
   * Pornographic services
   */
  riskWords?: string;
  /**
   * @remarks
   * The risk score. The default range is 0 to 99.
   * 
   * @example
   * 87.01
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
   * The start timestamp of the slice, in milliseconds.
   * 
   * @example
   * 1678854649720
   */
  startTimestamp?: number;
  /**
   * @remarks
   * The transcribed text of the segmented audio.
   * 
   * @example
   * The weather is really nice today
   */
  text?: string;
  /**
   * @remarks
   * The temporary URL of the segmented audio file.
   * 
   * @example
   * https://aliyundoc.com
   */
  url?: string;
  static names(): { [key: string]: string } {
    return {
      descriptions: 'Descriptions',
      endTime: 'EndTime',
      endTimestamp: 'EndTimestamp',
      extend: 'Extend',
      labels: 'Labels',
      originAlgoResult: 'OriginAlgoResult',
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
      originAlgoResult: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      result: { 'type': 'array', 'itemType': VoiceModerationResultResponseBodyDataSliceDetailsResult },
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
    if(this.originAlgoResult) {
      $dara.Model.validateMap(this.originAlgoResult);
    }
    if(Array.isArray(this.result)) {
      $dara.Model.validateArray(this.result);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class VoiceModerationResultResponseBodyData extends $dara.Model {
  /**
   * @remarks
   * The summary of audio results.
   */
  audioSummarys?: VoiceModerationResultResponseBodyDataAudioSummarys[];
  /**
   * @remarks
   * The value of the dataId parameter passed in the API request. If this parameter is not specified in the request, this field is not returned.
   * 
   * @example
   * data1234
   */
  dataId?: string;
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
   * The ID of the manual review task.
   * 
   * @example
   * xxxxx-xxxxx
   */
  manualTaskId?: string;
  /**
   * @remarks
   * The risk level. It is returned based on the configured high and low risk scores. Valid values:
   * 
   * - high: High risk.
   * 
   * - medium: Medium risk.
   *  
   * - low: Low risk.
   * 
   * - none: No risk detected.
   * 
   * @example
   * high
   */
  riskLevel?: string;
  /**
   * @remarks
   * The segment results.
   */
  sliceDetails?: VoiceModerationResultResponseBodyDataSliceDetails[];
  /**
   * @remarks
   * The ID of the task.
   * 
   * @example
   * kw24ihd0WGkdi5nniVZM@qOj-1x5Ibb
   */
  taskId?: string;
  /**
   * @remarks
   * The URL of the task.
   * 
   * @example
   * https://aliyundoc.com
   */
  url?: string;
  static names(): { [key: string]: string } {
    return {
      audioSummarys: 'AudioSummarys',
      dataId: 'DataId',
      liveId: 'LiveId',
      manualTaskId: 'ManualTaskId',
      riskLevel: 'RiskLevel',
      sliceDetails: 'SliceDetails',
      taskId: 'TaskId',
      url: 'Url',
    };
  }

  static types(): { [key: string]: any } {
    return {
      audioSummarys: { 'type': 'array', 'itemType': VoiceModerationResultResponseBodyDataAudioSummarys },
      dataId: 'string',
      liveId: 'string',
      manualTaskId: 'string',
      riskLevel: 'string',
      sliceDetails: { 'type': 'array', 'itemType': VoiceModerationResultResponseBodyDataSliceDetails },
      taskId: 'string',
      url: 'string',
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

export class VoiceModerationResultResponseBody extends $dara.Model {
  /**
   * @remarks
   * The error code.
   * 
   * @example
   * 200
   */
  code?: number;
  /**
   * @remarks
   * The returned data.
   */
  data?: VoiceModerationResultResponseBodyData;
  /**
   * @remarks
   * The response message of the request.
   * 
   * @example
   * SUCCESS
   */
  message?: string;
  /**
   * @remarks
   * The ID of the request. This unique identifier is generated by Alibaba Cloud for the request and can be used for troubleshooting.
   * 
   * @example
   * 2881AD4F-638B-52A3-BA20-F74C5B1CEAE3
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
      data: VoiceModerationResultResponseBodyData,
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

