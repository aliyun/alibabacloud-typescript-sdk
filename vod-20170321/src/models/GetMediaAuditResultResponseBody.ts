// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetMediaAuditResultResponseBodyMediaAuditResultAudioResult extends $dara.Model {
  /**
   * @remarks
   * The category of the moderation result. Valid values:
   * 
   * - **normal**: normal.
   * - **spam**: spam.
   * - **ad**: ads.
   * - **politics**: political content.
   * - **terrorism**: terrorism.
   * - **abuse**: abuse.
   * - **porn**: pornography.
   * - **flood**: flooding.
   * - **contraband**: contraband.
   * - **meaningless**: meaningless.
   * 
   * @example
   * normal
   */
  label?: string;
  /**
   * @remarks
   * The moderation scene. Fixed value: **antispam**.
   * 
   * @example
   * antispam
   */
  scene?: string;
  /**
   * @remarks
   * The score of the audio that hits the label. Valid values: `[0, 100]`. The score indicates the probability that the audio belongs to the corresponding label category. A higher score indicates higher accuracy.
   * 
   * @example
   * 99.91
   */
  score?: string;
  /**
   * @remarks
   * The suggestion for the content moderation result. Valid values:
   * 
   * - **block**: violation.
   * - **review**: suspected.
   * - **pass**: passed.
   * 
   * @example
   * pass
   */
  suggestion?: string;
  static names(): { [key: string]: string } {
    return {
      label: 'Label',
      scene: 'Scene',
      score: 'Score',
      suggestion: 'Suggestion',
    };
  }

  static types(): { [key: string]: any } {
    return {
      label: 'string',
      scene: 'string',
      score: 'string',
      suggestion: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMediaAuditResultResponseBodyMediaAuditResultImageResultResult extends $dara.Model {
  /**
   * @remarks
   * The category of the moderation result.
   * 
   * If the scene is **porn**, valid values:
   * 
   * - **porn**: pornography.
   * - **sexy**: sexy.
   * - **normal**: normal.
   * 
   * If the scene is **terrorism**, valid values:
   * 
   * - **normal**: normal.
   * - **bloody**: bloody.
   * - **explosion**: explosion and smoke.
   * - **outfit**: special outfits.
   * - **logo**: special logos.
   * - **weapon**: weapons.
   * - **politics**: political content.
   * - **violence**: fighting.
   * - **crowd**: gatherings.
   * - **parade**: parades.
   * - **carcrash**: car crashes.
   * - **flag**: flags.
   * - **location**: landmarks.
   * - **others**: others.
   * 
   * If the scene is **ad**, valid values:
   * 
   * - **normal**: normal.
   * - **ad**: other ads.
   * - **politics**: text containing political content.
   * - **porn**: text containing pornographic content.
   * - **abuse**: text containing abusive content.
   * - **terrorism**: text containing terrorism content.
   * - **contraband**: text containing contraband content.
   * - **spam**: text containing other spam content.
   * - **npx**: intrusive ads.
   * - **qrcode**: QR codes.
   * - **programCode**: mini program codes.
   * 
   * If the scene is **live**, valid values:
   * - **normal**: normal.
   * - **meaningless**: no content in the image, such as a black or white screen.
   * - **PIP**: Picture-in-Picture (PiP).
   * - **smoking**: smoking.
   * - **drivelive**: live streaming in a vehicle.
   * 
   * If the scene is **logo**, valid values:
   * - **normal**: normal.
   * - **TV**: regulated logos.
   * - **trademark**: trademarks.
   * 
   * @example
   * porn
   */
  label?: string;
  /**
   * @remarks
   * The moderation scene. Valid values:
   * 
   * - **porn**: pornography detection.
   * - **terrorism**: terrorism and political content detection.
   * - **ad**: image and text violation detection.
   * - **live**: undesirable scene detection.
   * - **logo**: image logo detection.
   * 
   * @example
   * porn
   */
  scene?: string;
  /**
   * @remarks
   * The score of the image that hits the label. Valid values: `[0, 100]`. The score indicates the probability that the image belongs to the corresponding label category. A higher score indicates higher accuracy.
   * 
   * @example
   * 100.00000
   */
  score?: string;
  /**
   * @remarks
   * The suggestion for the content moderation result. Valid values:
   * 
   * - **block**: violation.
   * - **review**: suspected.
   * - **pass**: passed.
   * 
   * @example
   * pass
   */
  suggestion?: string;
  static names(): { [key: string]: string } {
    return {
      label: 'Label',
      scene: 'Scene',
      score: 'Score',
      suggestion: 'Suggestion',
    };
  }

  static types(): { [key: string]: any } {
    return {
      label: 'string',
      scene: 'string',
      score: 'string',
      suggestion: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMediaAuditResultResponseBodyMediaAuditResultImageResult extends $dara.Model {
  /**
   * @remarks
   * The category of the image moderation result. Multiple values are separated by commas (,). Valid values:
   * 
   * - **porn**: pornographic content.
   * - **terrorism**: terrorism and political content.
   * - **ad**: image and text violations.
   * - **live**: undesirable scenes.
   * - **logo**: image logos.
   * - **normal**: normal.
   * 
   * @example
   * porn
   */
  label?: string;
  /**
   * @remarks
   * The details of the image moderation result.
   */
  result?: GetMediaAuditResultResponseBodyMediaAuditResultImageResultResult[];
  /**
   * @remarks
   * The suggestion for the content moderation result. Valid values:
   * 
   * - **block**: violation.
   * - **review**: suspected.
   * - **pass**: passed.
   * 
   * @example
   * pass
   */
  suggestion?: string;
  /**
   * @remarks
   * The image category. Valid value: **cover** (thumbnail).
   * 
   * @example
   * cover
   */
  type?: string;
  /**
   * @remarks
   * The URL of the image.
   * 
   * @example
   * http://www.test.com/****.jpg
   */
  url?: string;
  static names(): { [key: string]: string } {
    return {
      label: 'Label',
      result: 'Result',
      suggestion: 'Suggestion',
      type: 'Type',
      url: 'Url',
    };
  }

  static types(): { [key: string]: any } {
    return {
      label: 'string',
      result: { 'type': 'array', 'itemType': GetMediaAuditResultResponseBodyMediaAuditResultImageResultResult },
      suggestion: 'string',
      type: 'string',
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

export class GetMediaAuditResultResponseBodyMediaAuditResultTextResult extends $dara.Model {
  /**
   * @remarks
   * The moderated text content.
   * 
   * @example
   * Hotline 123****
   */
  content?: string;
  /**
   * @remarks
   * The category of the moderation result. Valid values:
   * 
   * - **spam**: spam.
   * - **ad**: ads.
   * - **abuse**: abuse.
   * - **flood**: flooding.
   * - **contraband**: contraband.
   * - **meaningless**: meaningless.
   * - **normal**: normal.
   * 
   * @example
   * ad
   */
  label?: string;
  /**
   * @remarks
   * The moderation scene. Fixed value: **antispam**.
   * 
   * @example
   * antispam
   */
  scene?: string;
  /**
   * @remarks
   * The score of the text snapshot that hits the label. Valid values: `[0, 100]`. The score indicates the probability that the text belongs to the corresponding label category. A higher score indicates higher accuracy.
   * 
   * @example
   * 100.00000
   */
  score?: string;
  /**
   * @remarks
   * The suggestion for the content moderation result. Valid values:
   * 
   * - **block**: violation.
   * - **review**: suspected.
   * - **pass**: passed.
   * 
   * @example
   * pass
   */
  suggestion?: string;
  /**
   * @remarks
   * The text categorization. Valid value: **title** (title).
   * 
   * @example
   * title
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'Content',
      label: 'Label',
      scene: 'Scene',
      score: 'Score',
      suggestion: 'Suggestion',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'string',
      label: 'string',
      scene: 'string',
      score: 'string',
      suggestion: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMediaAuditResultResponseBodyMediaAuditResultVideoResultAdResultCounterList extends $dara.Model {
  /**
   * @remarks
   * The number of video snapshots.
   * 
   * @example
   * 12
   */
  count?: number;
  /**
   * @remarks
   * The category of the ad moderation result. Valid values:
   * - **normal**: normal.
   * - **ad**: other ads.
   * - **politics**: text containing political content.
   * - **porn**: text containing pornographic content.
   * - **abuse**: text containing abusive content.
   * - **terrorism**: text containing terrorism content.
   * - **contraband**: text containing contraband content.
   * - **spam**: text containing other spam content.
   * - **npx**: intrusive ads.
   * - **qrcode**: QR codes.
   * - **programCode**: mini program codes.
   * 
   * @example
   * ad
   */
  label?: string;
  static names(): { [key: string]: string } {
    return {
      count: 'Count',
      label: 'Label',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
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

export class GetMediaAuditResultResponseBodyMediaAuditResultVideoResultAdResultTopList extends $dara.Model {
  /**
   * @remarks
   * The category of the ad moderation result. Valid values:
   * - **normal**: normal.
   * - **ad**: other ads.
   * - **politics**: text containing political content.
   * - **porn**: text containing pornographic content.
   * - **abuse**: text containing abusive content.
   * - **terrorism**: text containing terrorism content.
   * - **contraband**: text containing contraband content.
   * - **spam**: text containing other spam content.
   * - **npx**: intrusive ads.
   * - **qrcode**: QR codes.
   * - **programCode**: mini program codes.
   * 
   * @example
   * ad
   */
  label?: string;
  /**
   * @remarks
   * The score of the video snapshot that hits the label. Valid values: `[0, 100]`. The precision is 10 decimal places. The score indicates the probability that the video snapshot belongs to the corresponding label category. A higher score indicates higher accuracy.
   * 
   * @example
   * 100
   */
  score?: string;
  /**
   * @remarks
   * The position of the video snapshot in the video. Unit: milliseconds.
   * 
   * @example
   * 10
   */
  timestamp?: string;
  /**
   * @remarks
   * The URL of the video snapshot.
   * 
   * @example
   * http://temp-testbucket.oss-cn-shanghai.aliyuncs.com/aivideocensor/****.jpg
   */
  url?: string;
  static names(): { [key: string]: string } {
    return {
      label: 'Label',
      score: 'Score',
      timestamp: 'Timestamp',
      url: 'Url',
    };
  }

  static types(): { [key: string]: any } {
    return {
      label: 'string',
      score: 'string',
      timestamp: 'string',
      url: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMediaAuditResultResponseBodyMediaAuditResultVideoResultAdResult extends $dara.Model {
  /**
   * @remarks
   * The average score of the video snapshots that hit the label. Valid values: `[0, 100]`. The precision is 10 decimal places. The score indicates the probability that the video snapshot belongs to the corresponding label category. A higher score indicates higher accuracy.
   * 
   * @example
   * 100
   */
  averageScore?: string;
  /**
   * @remarks
   * The categories of the moderation results and the number of video snapshots for each category.
   */
  counterList?: GetMediaAuditResultResponseBodyMediaAuditResultVideoResultAdResultCounterList[];
  /**
   * @remarks
   * The category of the ad moderation result. Valid values:
   * - **normal**: normal.
   * - **ad**: other ads.
   * - **politics**: text containing political content.
   * - **porn**: text containing pornographic content.
   * - **abuse**: text containing abusive content.
   * - **terrorism**: text containing terrorism content.
   * - **contraband**: text containing contraband content.
   * - **spam**: text containing other spam content.
   * - **npx**: intrusive ads.
   * - **qrcode**: QR codes.
   * - **programCode**: mini program codes.
   * 
   * @example
   * ad
   */
  label?: string;
  /**
   * @remarks
   * The highest score of the video snapshots that hit the label. Valid values: `[0, 100]`. The precision is 10 decimal places. The score indicates the probability that the video snapshot belongs to the corresponding label category. A higher score indicates higher accuracy.
   * 
   * @example
   * 100
   */
  maxScore?: string;
  /**
   * @remarks
   * The suggestion for the content moderation result. Valid values:
   * 
   * - **block**: violation.
   * - **review**: suspected.
   * - **pass**: passed.
   * 
   * @example
   * block
   */
  suggestion?: string;
  /**
   * @remarks
   * The information about the video snapshots with the highest scores for the hit label.
   */
  topList?: GetMediaAuditResultResponseBodyMediaAuditResultVideoResultAdResultTopList[];
  static names(): { [key: string]: string } {
    return {
      averageScore: 'AverageScore',
      counterList: 'CounterList',
      label: 'Label',
      maxScore: 'MaxScore',
      suggestion: 'Suggestion',
      topList: 'TopList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      averageScore: 'string',
      counterList: { 'type': 'array', 'itemType': GetMediaAuditResultResponseBodyMediaAuditResultVideoResultAdResultCounterList },
      label: 'string',
      maxScore: 'string',
      suggestion: 'string',
      topList: { 'type': 'array', 'itemType': GetMediaAuditResultResponseBodyMediaAuditResultVideoResultAdResultTopList },
    };
  }

  validate() {
    if(Array.isArray(this.counterList)) {
      $dara.Model.validateArray(this.counterList);
    }
    if(Array.isArray(this.topList)) {
      $dara.Model.validateArray(this.topList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMediaAuditResultResponseBodyMediaAuditResultVideoResultGreenEnhancedResultCounterList extends $dara.Model {
  /**
   * @remarks
   * The number of video frames for the corresponding label.
   * 
   * @example
   * 10
   */
  count?: number;
  /**
   * @remarks
   * The moderation result label.
   * 
   * @example
   * porn
   */
  label?: string;
  static names(): { [key: string]: string } {
    return {
      count: 'Count',
      label: 'Label',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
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

export class GetMediaAuditResultResponseBodyMediaAuditResultVideoResultGreenEnhancedResultTopList extends $dara.Model {
  /**
   * @remarks
   * The moderation result category.
   * 
   * @example
   * porn
   */
  label?: string;
  /**
   * @remarks
   * The confidence score of the video snapshot for the matched label.
   * 
   * @example
   * 99.5
   */
  score?: string;
  /**
   * @remarks
   * The position of the video snapshot in the video.
   * 
   * @example
   * 2026-01-02T03:04:05Z
   */
  timestamp?: string;
  /**
   * @remarks
   * The URL of the video snapshot.
   * 
   * @example
   * https://example.com/audit/snapshot-00001.jpg
   */
  url?: string;
  static names(): { [key: string]: string } {
    return {
      label: 'Label',
      score: 'Score',
      timestamp: 'Timestamp',
      url: 'Url',
    };
  }

  static types(): { [key: string]: any } {
    return {
      label: 'string',
      score: 'string',
      timestamp: 'string',
      url: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMediaAuditResultResponseBodyMediaAuditResultVideoResultGreenEnhancedResult extends $dara.Model {
  /**
   * @remarks
   * The average confidence score of the matched frames. This field is left empty if no frames are matched.
   * 
   * @example
   * 99.5
   */
  averageScore?: string;
  /**
   * @remarks
   * The aggregation of violation label counts, including Label for the Green label and Count for the number of matched frames for the label.
   */
  counterList?: GetMediaAuditResultResponseBodyMediaAuditResultVideoResultGreenEnhancedResultCounterList[];
  /**
   * @remarks
   * The union of matched native Green labels, separated by commas, such as pornographic_adultContent_tii. If no labels are matched, the value is normal.
   * 
   * @example
   * normal
   */
  label?: string;
  /**
   * @remarks
   * The maximum confidence score of the matched frames. This field is left empty if no frames are matched.
   * 
   * @example
   * 100
   */
  maxScore?: string;
  /**
   * @remarks
   * The frame moderation conclusion, which is mapped from frameResult.riskLevel: high maps to block, medium or low maps to review, and none maps to pass.
   * 
   * @example
   * pass
   */
  suggestion?: string;
  /**
   * @remarks
   * The details of the matched frames, sorted in descending order of confidence score.
   */
  topList?: GetMediaAuditResultResponseBodyMediaAuditResultVideoResultGreenEnhancedResultTopList[];
  static names(): { [key: string]: string } {
    return {
      averageScore: 'AverageScore',
      counterList: 'CounterList',
      label: 'Label',
      maxScore: 'MaxScore',
      suggestion: 'Suggestion',
      topList: 'TopList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      averageScore: 'string',
      counterList: { 'type': 'array', 'itemType': GetMediaAuditResultResponseBodyMediaAuditResultVideoResultGreenEnhancedResultCounterList },
      label: 'string',
      maxScore: 'string',
      suggestion: 'string',
      topList: { 'type': 'array', 'itemType': GetMediaAuditResultResponseBodyMediaAuditResultVideoResultGreenEnhancedResultTopList },
    };
  }

  validate() {
    if(Array.isArray(this.counterList)) {
      $dara.Model.validateArray(this.counterList);
    }
    if(Array.isArray(this.topList)) {
      $dara.Model.validateArray(this.topList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMediaAuditResultResponseBodyMediaAuditResultVideoResultLiveResultCounterList extends $dara.Model {
  /**
   * @remarks
   * The number of video snapshots.
   * 
   * @example
   * 2
   */
  count?: number;
  /**
   * @remarks
   * The category of the moderation result. Valid values:
   * - **normal**: normal.
   * - **meaningless**: no content in the image, such as a black or white screen.
   * - **PIP**: Picture-in-Picture (PiP).
   * - **smoking**: smoking.
   * - **drivelive**: live streaming in a vehicle.
   * 
   * @example
   * smoking
   */
  label?: string;
  static names(): { [key: string]: string } {
    return {
      count: 'Count',
      label: 'Label',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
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

export class GetMediaAuditResultResponseBodyMediaAuditResultVideoResultLiveResultTopList extends $dara.Model {
  /**
   * @remarks
   * The category of the moderation result. Valid values:
   * - **normal**: normal.
   * - **meaningless**: no content in the image, such as a black or white screen.
   * - **PIP**: Picture-in-Picture (PiP).
   * - **smoking**: smoking.
   * - **drivelive**: live streaming in a vehicle.
   * 
   * @example
   * smoking
   */
  label?: string;
  /**
   * @remarks
   * The score of the video snapshot that hits the label. Valid values: `[0, 100]`. The precision is 10 decimal places. The score indicates the probability that the video snapshot belongs to the corresponding label category. A higher score indicates higher accuracy.
   * 
   * @example
   * 100
   */
  score?: string;
  /**
   * @remarks
   * The position of the video snapshot in the video. Unit: milliseconds.
   * 
   * @example
   * 10
   */
  timestamp?: string;
  /**
   * @remarks
   * The URL of the video snapshot.
   * 
   * @example
   * http://temp-testbucket.oss-cn-shanghai.aliyuncs.com/aivideocensor/****.jpg
   */
  url?: string;
  static names(): { [key: string]: string } {
    return {
      label: 'Label',
      score: 'Score',
      timestamp: 'Timestamp',
      url: 'Url',
    };
  }

  static types(): { [key: string]: any } {
    return {
      label: 'string',
      score: 'string',
      timestamp: 'string',
      url: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMediaAuditResultResponseBodyMediaAuditResultVideoResultLiveResult extends $dara.Model {
  /**
   * @remarks
   * The average score of the video snapshots that hit the label. Valid values: `[0, 100]`. The precision is 10 decimal places. The score indicates the probability that the video snapshot belongs to the corresponding label category. A higher score indicates higher accuracy.
   * 
   * @example
   * 100
   */
  averageScore?: string;
  /**
   * @remarks
   * The categories of the undesirable moderation results and the number of video snapshots for each category.
   */
  counterList?: GetMediaAuditResultResponseBodyMediaAuditResultVideoResultLiveResultCounterList[];
  /**
   * @remarks
   * The category of the moderation result. Valid values:
   * - **normal**: normal.
   * - **meaningless**: no content in the image, such as a black or white screen.
   * - **PIP**: Picture-in-Picture (PiP).
   * - **smoking**: smoking.
   * - **drivelive**: live streaming in a vehicle.
   * 
   * @example
   * smoking
   */
  label?: string;
  /**
   * @remarks
   * The highest score of the video snapshots that hit the label. Valid values: `[0, 100]`. The precision is 10 decimal places. The score indicates the probability that the video snapshot belongs to the corresponding label category. A higher score indicates higher accuracy.
   * 
   * @example
   * 100
   */
  maxScore?: string;
  /**
   * @remarks
   * The suggestion for the content moderation result. Valid values:
   * 
   * - **block**: violation.
   * - **review**: suspected.
   * - **pass**: passed.
   * 
   * @example
   * block
   */
  suggestion?: string;
  /**
   * @remarks
   * The information about the video snapshots with the highest scores for the hit label.
   */
  topList?: GetMediaAuditResultResponseBodyMediaAuditResultVideoResultLiveResultTopList[];
  static names(): { [key: string]: string } {
    return {
      averageScore: 'AverageScore',
      counterList: 'CounterList',
      label: 'Label',
      maxScore: 'MaxScore',
      suggestion: 'Suggestion',
      topList: 'TopList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      averageScore: 'string',
      counterList: { 'type': 'array', 'itemType': GetMediaAuditResultResponseBodyMediaAuditResultVideoResultLiveResultCounterList },
      label: 'string',
      maxScore: 'string',
      suggestion: 'string',
      topList: { 'type': 'array', 'itemType': GetMediaAuditResultResponseBodyMediaAuditResultVideoResultLiveResultTopList },
    };
  }

  validate() {
    if(Array.isArray(this.counterList)) {
      $dara.Model.validateArray(this.counterList);
    }
    if(Array.isArray(this.topList)) {
      $dara.Model.validateArray(this.topList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMediaAuditResultResponseBodyMediaAuditResultVideoResultLogoResultCounterList extends $dara.Model {
  /**
   * @remarks
   * The number of video snapshots.
   * 
   * @example
   * 1
   */
  count?: number;
  /**
   * @remarks
   * The category of the logo moderation result. Valid values:
   * - **normal**: normal.
   * - **TV**: regulated logos.
   * - **trademark**: trademarks.
   * 
   * @example
   * TV
   */
  label?: string;
  static names(): { [key: string]: string } {
    return {
      count: 'Count',
      label: 'Label',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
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

export class GetMediaAuditResultResponseBodyMediaAuditResultVideoResultLogoResultTopList extends $dara.Model {
  /**
   * @remarks
   * The category of the logo moderation result. Valid values:
   * - **normal**: normal.
   * - **TV**: regulated logos.
   * - **trademark**: trademarks.
   * 
   * @example
   * TV
   */
  label?: string;
  /**
   * @remarks
   * The score of the video snapshot that hits the label. Valid values: `[0, 100]`. The precision is 10 decimal places. The score indicates the probability that the video snapshot belongs to the corresponding label category. A higher score indicates higher accuracy.
   * 
   * @example
   * 100
   */
  score?: string;
  /**
   * @remarks
   * The position of the video snapshot in the video. Unit: milliseconds.
   * 
   * @example
   * 16
   */
  timestamp?: string;
  /**
   * @remarks
   * The URL of the video snapshot.
   * 
   * @example
   * http://temp-testbucket.oss-cn-shanghai.aliyuncs.com/aivideocensor/****.jpg
   */
  url?: string;
  static names(): { [key: string]: string } {
    return {
      label: 'Label',
      score: 'Score',
      timestamp: 'Timestamp',
      url: 'Url',
    };
  }

  static types(): { [key: string]: any } {
    return {
      label: 'string',
      score: 'string',
      timestamp: 'string',
      url: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMediaAuditResultResponseBodyMediaAuditResultVideoResultLogoResult extends $dara.Model {
  /**
   * @remarks
   * The average score of the video snapshots that hit the label. Valid values: `[0, 100]`. The precision is 10 decimal places. The score indicates the probability that the video snapshot belongs to the corresponding label category. A higher score indicates higher accuracy.
   * 
   * @example
   * 100
   */
  averageScore?: string;
  /**
   * @remarks
   * The categories of the moderation results and the number of video snapshots for each category.
   */
  counterList?: GetMediaAuditResultResponseBodyMediaAuditResultVideoResultLogoResultCounterList[];
  /**
   * @remarks
   * The category of the logo moderation result. Valid values:
   * - **normal**: normal.
   * - **TV**: regulated logos.
   * - **trademark**: trademarks.
   * 
   * @example
   * TV
   */
  label?: string;
  /**
   * @remarks
   * The highest score of the video snapshots that hit the label. Valid values: `[0, 100]`. The precision is 10 decimal places. The score indicates the probability that the video snapshot belongs to the corresponding label category. A higher score indicates higher accuracy.
   * 
   * @example
   * 100
   */
  maxScore?: string;
  /**
   * @remarks
   * The suggestion for the content moderation result. Valid values:
   * 
   * - **block**: violation.
   * - **review**: suspected.
   * - **pass**: passed.
   * 
   * @example
   * block
   */
  suggestion?: string;
  /**
   * @remarks
   * The information about the video snapshots with the highest scores for the hit label.
   */
  topList?: GetMediaAuditResultResponseBodyMediaAuditResultVideoResultLogoResultTopList[];
  static names(): { [key: string]: string } {
    return {
      averageScore: 'AverageScore',
      counterList: 'CounterList',
      label: 'Label',
      maxScore: 'MaxScore',
      suggestion: 'Suggestion',
      topList: 'TopList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      averageScore: 'string',
      counterList: { 'type': 'array', 'itemType': GetMediaAuditResultResponseBodyMediaAuditResultVideoResultLogoResultCounterList },
      label: 'string',
      maxScore: 'string',
      suggestion: 'string',
      topList: { 'type': 'array', 'itemType': GetMediaAuditResultResponseBodyMediaAuditResultVideoResultLogoResultTopList },
    };
  }

  validate() {
    if(Array.isArray(this.counterList)) {
      $dara.Model.validateArray(this.counterList);
    }
    if(Array.isArray(this.topList)) {
      $dara.Model.validateArray(this.topList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMediaAuditResultResponseBodyMediaAuditResultVideoResultPornResultCounterList extends $dara.Model {
  /**
   * @remarks
   * The number of video snapshots.
   * 
   * @example
   * 1
   */
  count?: number;
  /**
   * @remarks
   * The pornography detection result. Valid values:
   * 
   * - **porn**: pornography.
   * - **sexy**: sexy.
   * - **normal**: normal.
   * 
   * @example
   * porn
   */
  label?: string;
  static names(): { [key: string]: string } {
    return {
      count: 'Count',
      label: 'Label',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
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

export class GetMediaAuditResultResponseBodyMediaAuditResultVideoResultPornResultTopList extends $dara.Model {
  /**
   * @remarks
   * The pornography detection result. Valid values:
   * 
   * - **porn**: pornography.
   * - **sexy**: sexy.
   * - **normal**: normal.
   * 
   * @example
   * porn
   */
  label?: string;
  /**
   * @remarks
   * The score of the video snapshot that hits the label. Valid values: `[0, 100]`. The precision is 10 decimal places. The score indicates the probability that the video snapshot belongs to the corresponding label category. A higher score indicates higher accuracy.
   * 
   * @example
   * 100.0000
   */
  score?: string;
  /**
   * @remarks
   * The position of the video snapshot in the video. Unit: milliseconds.
   * 
   * @example
   * 3005
   */
  timestamp?: string;
  /**
   * @remarks
   * The URL of the video snapshot.
   * 
   * @example
   * http://temp-testbucket.oss-cn-shanghai.aliyuncs.com/aivideocensor/****.jpg
   */
  url?: string;
  static names(): { [key: string]: string } {
    return {
      label: 'Label',
      score: 'Score',
      timestamp: 'Timestamp',
      url: 'Url',
    };
  }

  static types(): { [key: string]: any } {
    return {
      label: 'string',
      score: 'string',
      timestamp: 'string',
      url: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMediaAuditResultResponseBodyMediaAuditResultVideoResultPornResult extends $dara.Model {
  /**
   * @remarks
   * The average score of the video snapshots that hit the label. Valid values: `[0, 100]`. The precision is 10 decimal places. The score indicates the probability that the video snapshot belongs to the corresponding label category. A higher score indicates higher accuracy.
   * 
   * @example
   * 100
   */
  averageScore?: string;
  /**
   * @remarks
   * The categories of the moderation results and the number of video snapshots for each category.
   */
  counterList?: GetMediaAuditResultResponseBodyMediaAuditResultVideoResultPornResultCounterList[];
  /**
   * @remarks
   * The pornography detection result. Valid values:
   * 
   * - **porn**: pornography.
   * - **sexy**: sexy.
   * - **normal**: normal.
   * 
   * @example
   * porn
   */
  label?: string;
  /**
   * @remarks
   * The highest score of the video snapshots that hit the label. Valid values: `[0, 100]`. The precision is 10 decimal places. The score indicates the probability that the video snapshot belongs to the corresponding label category. A higher score indicates higher accuracy.
   * 
   * @example
   * 100
   */
  maxScore?: string;
  /**
   * @remarks
   * The suggestion for the pornography detection result. Valid values:
   * 
   * - **block**: violation.
   * - **review**: suspected.
   * - **pass**: passed.
   * 
   * @example
   * pass
   */
  suggestion?: string;
  /**
   * @remarks
   * The information about the video snapshots with the highest scores for the hit label.
   */
  topList?: GetMediaAuditResultResponseBodyMediaAuditResultVideoResultPornResultTopList[];
  static names(): { [key: string]: string } {
    return {
      averageScore: 'AverageScore',
      counterList: 'CounterList',
      label: 'Label',
      maxScore: 'MaxScore',
      suggestion: 'Suggestion',
      topList: 'TopList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      averageScore: 'string',
      counterList: { 'type': 'array', 'itemType': GetMediaAuditResultResponseBodyMediaAuditResultVideoResultPornResultCounterList },
      label: 'string',
      maxScore: 'string',
      suggestion: 'string',
      topList: { 'type': 'array', 'itemType': GetMediaAuditResultResponseBodyMediaAuditResultVideoResultPornResultTopList },
    };
  }

  validate() {
    if(Array.isArray(this.counterList)) {
      $dara.Model.validateArray(this.counterList);
    }
    if(Array.isArray(this.topList)) {
      $dara.Model.validateArray(this.topList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMediaAuditResultResponseBodyMediaAuditResultVideoResultTerrorismResultCounterList extends $dara.Model {
  /**
   * @remarks
   * The number of video snapshots for the terrorism and political content moderation result.
   * 
   * @example
   * 1
   */
  count?: number;
  /**
   * @remarks
   * The moderation label for terrorism and political content. Valid values:
   * - **normal**: normal
   * - **bloody**: bloody scenes
   * - **explosion**: explosions or smoke
   * - **outfit**: special outfits
   * - **logo**: special logos
   * - **weapon**: weapons
   * - **politics**: political content
   * - **violence**: fighting or violence
   * - **crowd**: crowd gathering
   * - **parade**: parades
   * - **carcrash**: car crash scenes
   * - **flag**: flags
   * - **location**: landmarks
   * - **others**: other content
   * 
   * @example
   * outfit
   */
  label?: string;
  static names(): { [key: string]: string } {
    return {
      count: 'Count',
      label: 'Label',
    };
  }

  static types(): { [key: string]: any } {
    return {
      count: 'number',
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

export class GetMediaAuditResultResponseBodyMediaAuditResultVideoResultTerrorismResultTopList extends $dara.Model {
  /**
   * @remarks
   * The moderation label for terrorism and political content. Valid values:
   * - **normal**: normal
   * - **bloody**: bloody scenes
   * - **explosion**: explosions or smoke
   * - **outfit**: special outfits
   * - **logo**: special logos
   * - **weapon**: weapons
   * - **politics**: political content
   * - **violence**: fighting or violence
   * - **crowd**: crowd gathering
   * - **parade**: parades
   * - **carcrash**: car crash scenes
   * - **flag**: flags
   * - **location**: landmarks
   * - **others**: other content
   * 
   * @example
   * normal
   */
  label?: string;
  /**
   * @remarks
   * The score of the video snapshot that hits the label. Valid values: `[0, 100]`. The precision is 10 decimal places. The score indicates the probability that the video snapshot belongs to the corresponding label category. A higher score indicates higher accuracy.
   * 
   * @example
   * 100.000
   */
  score?: string;
  /**
   * @remarks
   * The position of the video snapshot in the video. Unit: milliseconds.
   * 
   * @example
   * 3005
   */
  timestamp?: string;
  /**
   * @remarks
   * The URL of the video snapshot.
   * 
   * @example
   * http://temp-testbucket.oss-cn-shanghai.aliyuncs.com/aivideocensor/****.jpg
   */
  url?: string;
  static names(): { [key: string]: string } {
    return {
      label: 'Label',
      score: 'Score',
      timestamp: 'Timestamp',
      url: 'Url',
    };
  }

  static types(): { [key: string]: any } {
    return {
      label: 'string',
      score: 'string',
      timestamp: 'string',
      url: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMediaAuditResultResponseBodyMediaAuditResultVideoResultTerrorismResult extends $dara.Model {
  /**
   * @remarks
   * The average score of the video snapshots that hit the label. Valid values: `[0, 100]`. The precision is 10 decimal places. The score indicates the probability that the video snapshot belongs to the corresponding label category. A higher score indicates higher accuracy.
   * 
   * @example
   * 100
   */
  averageScore?: string;
  /**
   * @remarks
   * The categories of terrorism and political content moderation results and the number of video snapshots for each category.
   */
  counterList?: GetMediaAuditResultResponseBodyMediaAuditResultVideoResultTerrorismResultCounterList[];
  /**
   * @remarks
   * The moderation label for terrorism and political content. Valid values:
   * - **normal**: normal
   * - **bloody**: bloody scenes
   * - **explosion**: explosions or smoke
   * - **outfit**: special outfits
   * - **logo**: special logos
   * - **weapon**: weapons
   * - **politics**: political content
   * - **violence**: fighting or violence
   * - **crowd**: crowd gathering
   * - **parade**: parades
   * - **carcrash**: car crash scenes
   * - **flag**: flags
   * - **location**: landmarks
   * - **others**: other content
   * 
   * @example
   * normal
   */
  label?: string;
  /**
   * @remarks
   * The highest score of the video snapshots that hit the label. Valid values: `[0, 100]`. The precision is 10 decimal places. The score indicates the probability that the video snapshot belongs to the corresponding label category. A higher score indicates higher accuracy.
   * 
   * @example
   * 100
   */
  maxScore?: string;
  /**
   * @remarks
   * The moderation suggestion for terrorism and political content. Valid values:
   * - **block**: The content is blocked.
   * - **review**: The content requires manual review.
   * - **pass**: The content passes the review.
   * 
   * @example
   * pass
   */
  suggestion?: string;
  /**
   * @remarks
   * The information about the video snapshots with the highest scores for the hit label.
   */
  topList?: GetMediaAuditResultResponseBodyMediaAuditResultVideoResultTerrorismResultTopList[];
  static names(): { [key: string]: string } {
    return {
      averageScore: 'AverageScore',
      counterList: 'CounterList',
      label: 'Label',
      maxScore: 'MaxScore',
      suggestion: 'Suggestion',
      topList: 'TopList',
    };
  }

  static types(): { [key: string]: any } {
    return {
      averageScore: 'string',
      counterList: { 'type': 'array', 'itemType': GetMediaAuditResultResponseBodyMediaAuditResultVideoResultTerrorismResultCounterList },
      label: 'string',
      maxScore: 'string',
      suggestion: 'string',
      topList: { 'type': 'array', 'itemType': GetMediaAuditResultResponseBodyMediaAuditResultVideoResultTerrorismResultTopList },
    };
  }

  validate() {
    if(Array.isArray(this.counterList)) {
      $dara.Model.validateArray(this.counterList);
    }
    if(Array.isArray(this.topList)) {
      $dara.Model.validateArray(this.topList);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMediaAuditResultResponseBodyMediaAuditResultVideoResult extends $dara.Model {
  /**
   * @remarks
   * The ad moderation result.
   */
  adResult?: GetMediaAuditResultResponseBodyMediaAuditResultVideoResultAdResult;
  /**
   * @remarks
   * The moderation result for the GreenEnhanced route.
   */
  greenEnhancedResult?: GetMediaAuditResultResponseBodyMediaAuditResultVideoResultGreenEnhancedResult;
  /**
   * @remarks
   * The category of the moderation result. Valid values:
   * - **porn**: pornographic content.
   * - **terrorism**: terrorism and political content.
   * - **ad**: image and text violations.
   * - **live**: undesirable scenes.
   * - **logo**: image logos.
   * - **normal**: normal.
   * 
   * @example
   * porn
   */
  label?: string;
  /**
   * @remarks
   * The undesirable content moderation result.
   */
  liveResult?: GetMediaAuditResultResponseBodyMediaAuditResultVideoResultLiveResult;
  /**
   * @remarks
   * The logo moderation result.
   */
  logoResult?: GetMediaAuditResultResponseBodyMediaAuditResultVideoResultLogoResult;
  /**
   * @remarks
   * The pornography detection result.
   */
  pornResult?: GetMediaAuditResultResponseBodyMediaAuditResultVideoResultPornResult;
  /**
   * @remarks
   * The suggestion for the content moderation result. Valid values:
   * 
   * - **block**: violation.
   * - **review**: suspected.
   * - **pass**: passed.
   * 
   * @example
   * pass
   */
  suggestion?: string;
  /**
   * @remarks
   * The moderation result for terrorism and political content.
   */
  terrorismResult?: GetMediaAuditResultResponseBodyMediaAuditResultVideoResultTerrorismResult;
  static names(): { [key: string]: string } {
    return {
      adResult: 'AdResult',
      greenEnhancedResult: 'GreenEnhancedResult',
      label: 'Label',
      liveResult: 'LiveResult',
      logoResult: 'LogoResult',
      pornResult: 'PornResult',
      suggestion: 'Suggestion',
      terrorismResult: 'TerrorismResult',
    };
  }

  static types(): { [key: string]: any } {
    return {
      adResult: GetMediaAuditResultResponseBodyMediaAuditResultVideoResultAdResult,
      greenEnhancedResult: GetMediaAuditResultResponseBodyMediaAuditResultVideoResultGreenEnhancedResult,
      label: 'string',
      liveResult: GetMediaAuditResultResponseBodyMediaAuditResultVideoResultLiveResult,
      logoResult: GetMediaAuditResultResponseBodyMediaAuditResultVideoResultLogoResult,
      pornResult: GetMediaAuditResultResponseBodyMediaAuditResultVideoResultPornResult,
      suggestion: 'string',
      terrorismResult: GetMediaAuditResultResponseBodyMediaAuditResultVideoResultTerrorismResult,
    };
  }

  validate() {
    if(this.adResult && typeof (this.adResult as any).validate === 'function') {
      (this.adResult as any).validate();
    }
    if(this.greenEnhancedResult && typeof (this.greenEnhancedResult as any).validate === 'function') {
      (this.greenEnhancedResult as any).validate();
    }
    if(this.liveResult && typeof (this.liveResult as any).validate === 'function') {
      (this.liveResult as any).validate();
    }
    if(this.logoResult && typeof (this.logoResult as any).validate === 'function') {
      (this.logoResult as any).validate();
    }
    if(this.pornResult && typeof (this.pornResult as any).validate === 'function') {
      (this.pornResult as any).validate();
    }
    if(this.terrorismResult && typeof (this.terrorismResult as any).validate === 'function') {
      (this.terrorismResult as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMediaAuditResultResponseBodyMediaAuditResult extends $dara.Model {
  /**
   * @remarks
   * The moderated content that contains violations. Multiple values are separated by commas (,). Valid values:
   * 
   * - **video**: video.
   * - **image-cover**: thumbnail.
   * - **text-title**: title.
   * 
   * @example
   * video
   */
  abnormalModules?: string;
  /**
   * @remarks
   * The audio moderation result.
   */
  audioResult?: GetMediaAuditResultResponseBodyMediaAuditResultAudioResult[];
  /**
   * @remarks
   * The image moderation result.
   */
  imageResult?: GetMediaAuditResultResponseBodyMediaAuditResultImageResult[];
  /**
   * @remarks
   * The category of the content moderation result. Multiple values are separated by commas (,). Valid values:
   * - **porn**: pornographic content.
   * - **terrorism**: terrorism and political content.
   * - **ad**: image and text violations.
   * - **live**: undesirable scenes.
   * - **logo**: image logos.
   * - **audio**: audio anti-spam.
   * - **normal**: normal.
   * 
   * @example
   * porn
   */
  label?: string;
  /**
   * @remarks
   * The suggestion for the content moderation result. Valid values:
   * 
   * - **block**: violation.
   * - **review**: suspected.
   * - **pass**: passed.
   * 
   * @example
   * pass
   */
  suggestion?: string;
  /**
   * @remarks
   * The text moderation result.
   */
  textResult?: GetMediaAuditResultResponseBodyMediaAuditResultTextResult[];
  /**
   * @remarks
   * The video moderation result.
   */
  videoResult?: GetMediaAuditResultResponseBodyMediaAuditResultVideoResult;
  static names(): { [key: string]: string } {
    return {
      abnormalModules: 'AbnormalModules',
      audioResult: 'AudioResult',
      imageResult: 'ImageResult',
      label: 'Label',
      suggestion: 'Suggestion',
      textResult: 'TextResult',
      videoResult: 'VideoResult',
    };
  }

  static types(): { [key: string]: any } {
    return {
      abnormalModules: 'string',
      audioResult: { 'type': 'array', 'itemType': GetMediaAuditResultResponseBodyMediaAuditResultAudioResult },
      imageResult: { 'type': 'array', 'itemType': GetMediaAuditResultResponseBodyMediaAuditResultImageResult },
      label: 'string',
      suggestion: 'string',
      textResult: { 'type': 'array', 'itemType': GetMediaAuditResultResponseBodyMediaAuditResultTextResult },
      videoResult: GetMediaAuditResultResponseBodyMediaAuditResultVideoResult,
    };
  }

  validate() {
    if(Array.isArray(this.audioResult)) {
      $dara.Model.validateArray(this.audioResult);
    }
    if(Array.isArray(this.imageResult)) {
      $dara.Model.validateArray(this.imageResult);
    }
    if(Array.isArray(this.textResult)) {
      $dara.Model.validateArray(this.textResult);
    }
    if(this.videoResult && typeof (this.videoResult as any).validate === 'function') {
      (this.videoResult as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetMediaAuditResultResponseBody extends $dara.Model {
  /**
   * @remarks
   * The content moderation result.
   */
  mediaAuditResult?: GetMediaAuditResultResponseBodyMediaAuditResult;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * CB7D7232-1AB2-40FE-B8D5-****
   */
  requestId?: string;
  static names(): { [key: string]: string } {
    return {
      mediaAuditResult: 'MediaAuditResult',
      requestId: 'RequestId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      mediaAuditResult: GetMediaAuditResultResponseBodyMediaAuditResult,
      requestId: 'string',
    };
  }

  validate() {
    if(this.mediaAuditResult && typeof (this.mediaAuditResult as any).validate === 'function') {
      (this.mediaAuditResult as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

