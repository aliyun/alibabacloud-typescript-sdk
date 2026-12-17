// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ImAuditResponseBodyImageResultsResultResultsFrames extends $dara.Model {
  /**
   * @remarks
   * The confidence score. Valid values: 0 to 100. A higher confidence score indicates a higher credibility of the moderation result. Do not use this score in your business logic.
   * 
   * @example
   * 89.85
   */
  rate?: number;
  /**
   * @remarks
   * The temporary access URL of the truncated image. The URL is valid for 5 minutes.
   * 
   * @example
   * http://example.com/test-01.jpg
   */
  url?: string;
  static names(): { [key: string]: string } {
    return {
      rate: 'rate',
      url: 'url',
    };
  }

  static types(): { [key: string]: any } {
    return {
      rate: 'number',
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

export class ImAuditResponseBodyImageResultsResultResultsHintWordsInfo extends $dara.Model {
  /**
   * @remarks
   * The content of the risk keyword hit by the text.
   * 
   * @example
   * Sensitive keyword
   */
  context?: string;
  static names(): { [key: string]: string } {
    return {
      context: 'context',
    };
  }

  static types(): { [key: string]: any } {
    return {
      context: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ImAuditResponseBodyImageResultsResultResultsLogoData extends $dara.Model {
  /**
   * @remarks
   * The height of the logo area. Unit: pixels.
   * 
   * @example
   * 106
   */
  h?: number;
  /**
   * @remarks
   * The name of the recognized logo.
   * 
   * @example
   * Hunan TV
   */
  name?: string;
  /**
   * @remarks
   * The type of the recognized logo. Valid values: TV (TV station logo).
   * 
   * @example
   * TV
   */
  type?: string;
  /**
   * @remarks
   * The width of the logo area. Unit: pixels.
   * 
   * @example
   * 106
   */
  w?: number;
  /**
   * @remarks
   * The distance from the upper-left corner of the logo area to the y-axis, with the upper-left corner of the image as the coordinate origin. Unit: pixels.
   * 
   * @example
   * 140
   */
  x?: number;
  /**
   * @remarks
   * The distance from the upper-left corner of the logo area to the x-axis, with the upper-left corner of the image as the coordinate origin. Unit: pixels.
   * 
   * @example
   * 68
   */
  y?: number;
  static names(): { [key: string]: string } {
    return {
      h: 'h',
      name: 'name',
      type: 'type',
      w: 'w',
      x: 'x',
      y: 'y',
    };
  }

  static types(): { [key: string]: any } {
    return {
      h: 'number',
      name: 'string',
      type: 'string',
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

export class ImAuditResponseBodyImageResultsResultResultsProgramCodeData extends $dara.Model {
  /**
   * @remarks
   * The height of the mini program code area. Unit: pixels.
   * 
   * @example
   * 413.0
   */
  h?: number;
  /**
   * @remarks
   * The width of the mini program code area. Unit: pixels.
   * 
   * @example
   * 402.0
   */
  w?: number;
  /**
   * @remarks
   * The distance from the upper-left corner of the mini program code area to the y-axis, with the upper-left corner of the image as the coordinate origin. Unit: pixels.
   * 
   * @example
   * 11.0
   */
  x?: number;
  /**
   * @remarks
   * The distance from the upper-left corner of the mini program code area to the x-axis, with the upper-left corner of the image as the coordinate origin. Unit: pixels.
   * 
   * @example
   * 0.0
   */
  y?: number;
  static names(): { [key: string]: string } {
    return {
      h: 'h',
      w: 'w',
      x: 'x',
      y: 'y',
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

export class ImAuditResponseBodyImageResultsResultResultsQrcodeLocations extends $dara.Model {
  /**
   * @remarks
   * The height of the QR code area. Unit: pixels.
   * 
   * @example
   * 413.0
   */
  h?: number;
  /**
   * @remarks
   * The recognized QR code link.
   * 
   * @example
   * http://xxx
   */
  qrcode?: string;
  /**
   * @remarks
   * The width of the QR code area. Unit: pixels.
   * 
   * @example
   * 402.0
   */
  w?: number;
  /**
   * @remarks
   * The distance from the upper-left corner of the QR code area to the y-axis, with the upper-left corner of the image as the coordinate origin. Unit: pixels.
   * 
   * @example
   * 11
   */
  x?: number;
  /**
   * @remarks
   * The distance from the upper-left corner of the QR code area to the x-axis, with the upper-left corner of the image as the coordinate origin. Unit: pixels.
   * 
   * @example
   * 0
   */
  y?: number;
  static names(): { [key: string]: string } {
    return {
      h: 'h',
      qrcode: 'qrcode',
      w: 'w',
      x: 'x',
      y: 'y',
    };
  }

  static types(): { [key: string]: any } {
    return {
      h: 'number',
      qrcode: 'string',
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

export class ImAuditResponseBodyImageResultsResultResultsSfaceDataFaces extends $dara.Model {
  /**
   * @remarks
   * The face ID. The value is a string.
   * 
   * @example
   * AliFace_0001234
   */
  idid?: string;
  /**
   * @remarks
   * The name of the similar person. The value is a string.
   * 
   * @example
   * Matched person name
   */
  name?: string;
  /**
   * @remarks
   * The confidence score. The value is a floating-point number. Valid values: 0 to 100. A value of 0 indicates the lowest confidence, and a value of 100 indicates the highest confidence. A higher confidence score indicates a higher credibility of the person recognition result.
   * 
   * @example
   * 91.54
   */
  re?: number;
  static names(): { [key: string]: string } {
    return {
      idid: 'idid',
      name: 'name',
      re: 're',
    };
  }

  static types(): { [key: string]: any } {
    return {
      idid: 'string',
      name: 'string',
      re: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ImAuditResponseBodyImageResultsResultResultsSfaceData extends $dara.Model {
  /**
   * @remarks
   * The recognized face information.
   */
  faces?: ImAuditResponseBodyImageResultsResultResultsSfaceDataFaces[];
  /**
   * @remarks
   * The height of the face area. Unit: pixels.
   * 
   * @example
   * 121
   */
  h?: number;
  /**
   * @remarks
   * The width of the face area. Unit: pixels.
   * 
   * @example
   * 47
   */
  w?: number;
  /**
   * @remarks
   * The distance from the upper-left corner of the face area to the y-axis, with the upper-left corner of the image as the coordinate origin. Unit: pixels.
   * 
   * @example
   * 49
   */
  x?: number;
  /**
   * @remarks
   * The distance from the upper-left corner of the face area to the y-axis, with the upper-left corner of the image as the coordinate origin. Unit: pixels.
   * 
   * @example
   * 39
   */
  y?: number;
  static names(): { [key: string]: string } {
    return {
      faces: 'faces',
      h: 'h',
      w: 'w',
      x: 'x',
      y: 'y',
    };
  }

  static types(): { [key: string]: any } {
    return {
      faces: { 'type': 'array', 'itemType': ImAuditResponseBodyImageResultsResultResultsSfaceDataFaces },
      h: 'number',
      w: 'number',
      x: 'number',
      y: 'number',
    };
  }

  validate() {
    if(Array.isArray(this.faces)) {
      $dara.Model.validateArray(this.faces);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ImAuditResponseBodyImageResultsResultResults extends $dara.Model {
  /**
   * @remarks
   * The category of the moderation result. The categories vary based on the moderation scenario. Details:
   * 
   * - Categories for the porn scenario:
   * 
   *     - normal: normal.
   * 
   *     - sexy: sexy.
   * 
   *     - porn: pornographic.
   * 
   * - Categories for the terrorism scenario:
   * 
   *     - normal: normal.
   * 
   *     - bloody: bloody.
   * 
   *     - explosion: explosion and smoke.
   * 
   *     - outfit: special outfit.
   * 
   *     - logo: special logo.
   * 
   *     - weapon: weapon.
   * 
   *     - politics: political content.
   * 
   *     - violence: violence.
   *     
   *     - crowd: crowd.
   * 
   *     - parade: parade.
   * 
   *     - carcrash: car crash.
   * 
   *     - flag: flag.
   * 
   *     - location: landmark.
   * 
   *     - others: others.
   * 
   * - Categories for the ad scenario:
   * 
   *     - normal: normal.
   * 
   *     - ad: other ads.
   * 
   *     - politics: political content in text.
   * 
   *     - porn: pornographic content in text.
   * 
   *     - abuse: abusive content in text.
   * 
   *     - terrorism: terrorist content in text.
   * 
   *     - contraband: contraband content in text.
   * 
   *     - spam: other spam content in text.
   * 
   *     - npx: nuisance ad.
   * 
   *     - qrcode: QR code.
   * 
   *     - programCode: mini program code.
   * 
   * - Categories for the qrcode scenario:
   * 
   *     - normal: normal.
   * 
   *     - qrcode: QR code.
   * 
   *     - programCode: mini program code.
   * 
   * - Categories for the live scenario:
   * 
   *     - normal: normal.
   * 
   *     - meaningless: no content in the image, such as a black or white screen.
   * 
   *     - PIP: picture-in-picture.
   * 
   *     - smoking: smoking.
   * 
   *     - drivelive: in-car live streaming.
   * 
   * - Categories for the logo scenario:
   * 
   *     - normal: normal.
   * 
   *     - TV: controlled logo.
   * 
   *     - trademark: trademark.
   * 
   * @example
   * sexy
   */
  label?: string;
  /**
   * @remarks
   * The confidence level. Valid values: 0 to 100. A value of 0 indicates the lowest confidence level, and a value of 100 indicates the highest confidence level. If suggestion is pass, a higher confidence level indicates a higher probability that the content is normal. If suggestion is review or block, a lower confidence level indicates a higher probability of a content violation.
   * 
   * > This value is for reference only. Do not use this value in your business logic. Use the suggestion and label (or sublabel returned by some operations) results to determine content violations.
   * 
   * @example
   * 91.54
   */
  rate?: number;
  /**
   * @remarks
   * The image moderation scenario. Valid values:
   * 
   * - porn: intelligent pornography detection for images.
   * 
   * - terrorism: terrorist and political content detection for images.
   * 
   * - ad: ad and text violation detection.
   * 
   * - qrcode: QR code detection for images.
   * 
   * - live: undesirable scene detection for images.
   * 
   * - logo: logo detection for images.
   * 
   * @example
   * porn
   */
  scene?: string;
  /**
   * @remarks
   * The recommended operation to execute. Valid values for what to do next:
   * 
   * - pass: The content is normal, and no further operation is required.
   * 
   * - review: The result is uncertain, and manual review is required.
   * 
   * - block: The content violates regulations. Delete the content or restrict its public access.
   * 
   * @example
   * block
   */
  suggestion?: string;
  /**
   * @remarks
   * The temporary access URLs of each frame image after truncation. This parameter is returned if the image to be moderated is truncated because it is too long.
   */
  frames?: ImAuditResponseBodyImageResultsResultResultsFrames[];
  /**
   * @remarks
   * The information about the risk keywords hit by the ad text in the image. This parameter is returned when the image contains ads or text violations.
   */
  hintWordsInfo?: ImAuditResponseBodyImageResultsResultResultsHintWordsInfo[];
  /**
   * @remarks
   * The recognized logo information. This parameter is returned when the image contains a logo.
   */
  logoData?: ImAuditResponseBodyImageResultsResultResultsLogoData[];
  /**
   * @remarks
   * ocrData
   */
  ocrData?: string[];
  /**
   * @remarks
   * The location information of the mini program code. This parameter is returned when the image contains a mini program code.
   */
  programCodeData?: ImAuditResponseBodyImageResultsResultResultsProgramCodeData[];
  /**
   * @remarks
   * The text information contained in all QR codes in the image. This parameter is returned when the image contains QR codes.
   */
  qrcodeData?: string[];
  /**
   * @remarks
   * The coordinate information of the QR codes recognized in the image.
   */
  qrcodeLocations?: ImAuditResponseBodyImageResultsResultResultsQrcodeLocations[];
  /**
   * @remarks
   * The recognized terrorist and political content information. This parameter is returned when the image contains terrorist or political content.
   */
  sfaceData?: ImAuditResponseBodyImageResultsResultResultsSfaceData[];
  static names(): { [key: string]: string } {
    return {
      label: 'Label',
      rate: 'Rate',
      scene: 'Scene',
      suggestion: 'Suggestion',
      frames: 'frames',
      hintWordsInfo: 'hintWordsInfo',
      logoData: 'logoData',
      ocrData: 'ocrData',
      programCodeData: 'programCodeData',
      qrcodeData: 'qrcodeData',
      qrcodeLocations: 'qrcodeLocations',
      sfaceData: 'sfaceData',
    };
  }

  static types(): { [key: string]: any } {
    return {
      label: 'string',
      rate: 'number',
      scene: 'string',
      suggestion: 'string',
      frames: { 'type': 'array', 'itemType': ImAuditResponseBodyImageResultsResultResultsFrames },
      hintWordsInfo: { 'type': 'array', 'itemType': ImAuditResponseBodyImageResultsResultResultsHintWordsInfo },
      logoData: { 'type': 'array', 'itemType': ImAuditResponseBodyImageResultsResultResultsLogoData },
      ocrData: { 'type': 'array', 'itemType': 'string' },
      programCodeData: { 'type': 'array', 'itemType': ImAuditResponseBodyImageResultsResultResultsProgramCodeData },
      qrcodeData: { 'type': 'array', 'itemType': 'string' },
      qrcodeLocations: { 'type': 'array', 'itemType': ImAuditResponseBodyImageResultsResultResultsQrcodeLocations },
      sfaceData: { 'type': 'array', 'itemType': ImAuditResponseBodyImageResultsResultResultsSfaceData },
    };
  }

  validate() {
    if(Array.isArray(this.frames)) {
      $dara.Model.validateArray(this.frames);
    }
    if(Array.isArray(this.hintWordsInfo)) {
      $dara.Model.validateArray(this.hintWordsInfo);
    }
    if(Array.isArray(this.logoData)) {
      $dara.Model.validateArray(this.logoData);
    }
    if(Array.isArray(this.ocrData)) {
      $dara.Model.validateArray(this.ocrData);
    }
    if(Array.isArray(this.programCodeData)) {
      $dara.Model.validateArray(this.programCodeData);
    }
    if(Array.isArray(this.qrcodeData)) {
      $dara.Model.validateArray(this.qrcodeData);
    }
    if(Array.isArray(this.qrcodeLocations)) {
      $dara.Model.validateArray(this.qrcodeLocations);
    }
    if(Array.isArray(this.sfaceData)) {
      $dara.Model.validateArray(this.sfaceData);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ImAuditResponseBodyImageResultsResult extends $dara.Model {
  /**
   * @remarks
   * The error code, which is the same as the HTTP status code. This parameter is not returned if the operation is successful.
   * 
   * @example
   * 200
   */
  code?: number;
  /**
   * @remarks
   * The data ID of the moderated object.
   * 
   * > If dataId is specified in the request parameters, the corresponding dataId is returned.
   * 
   * @example
   * uuid-1234-1234-1234
   */
  dataId?: string;
  /**
   * @remarks
   * The additional information. In the ad scenario, this parameter may return the following content:
   * hitLibInfo: the information about the custom text library that is hit by the text in the image. The value is an array. For more information about the structure, see [hitLibInfo](https://help.aliyun.com/document_detail/268644.html).
   * 
   * @example
   * {"hitLibInfo":[{"context":"Test video","libCode":"1234567","libName":"Similar text library a"}]}
   */
  extras?: { [key: string]: any };
  /**
   * @remarks
   * The response message of the request.
   * 
   * @example
   * ok
   */
  msg?: string;
  /**
   * @remarks
   * The returned results. If the call is successful, the results contain one or more elements. Each element is a struct.
   */
  results?: ImAuditResponseBodyImageResultsResultResults[];
  /**
   * @remarks
   * The ID of the moderation task.
   * 
   * @example
   * img4wlJcb7p4wH4lAP3111111-12****
   */
  taskId?: string;
  /**
   * @remarks
   * The URL of the moderated object.
   * 
   * @example
   * http://example.com/example-****.jpg
   */
  url?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      dataId: 'dataId',
      extras: 'extras',
      msg: 'msg',
      results: 'results',
      taskId: 'taskId',
      url: 'url',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'number',
      dataId: 'string',
      extras: { 'type': 'map', 'keyType': 'string', 'valueType': 'any' },
      msg: 'string',
      results: { 'type': 'array', 'itemType': ImAuditResponseBodyImageResultsResultResults },
      taskId: 'string',
      url: 'string',
    };
  }

  validate() {
    if(this.extras) {
      $dara.Model.validateMap(this.extras);
    }
    if(Array.isArray(this.results)) {
      $dara.Model.validateArray(this.results);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ImAuditResponseBodyImageResults extends $dara.Model {
  /**
   * @remarks
   * The image moderation results.
   */
  result?: ImAuditResponseBodyImageResultsResult[];
  static names(): { [key: string]: string } {
    return {
      result: 'result',
    };
  }

  static types(): { [key: string]: any } {
    return {
      result: { 'type': 'array', 'itemType': ImAuditResponseBodyImageResultsResult },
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

export class ImAuditResponseBodyTextResultsResultResultsDetailsContexts extends $dara.Model {
  /**
   * @remarks
   * The risk keyword hit by the moderated text. This parameter is returned if a keyword is hit. If an algorithm model is hit, this parameter is not returned.
   * 
   * @example
   * Door-to-door service
   */
  context?: string;
  /**
   * @remarks
   * The code of the custom text library. This parameter is returned only when your custom text library is hit. The value is the text library code returned by the system after the risk text library is created.
   * 
   * @example
   * 123456
   */
  libCode?: string;
  /**
   * @remarks
   * The name of the custom text library. This parameter is returned only when a custom text library is hit. The value is the name specified when the text library is created.
   * 
   * @example
   * Your custom dictionary name.
   */
  libName?: string;
  /**
   * @remarks
   * The position of the keyword in the original text. This parameter is returned if a keyword is hit.
   */
  positions?: string[];
  /**
   * @remarks
   * The type of the behavior rule. This parameter is returned only when a behavior rule is hit. Valid values:
   * - user_id
   * - ip
   * - umid
   * - content
   * - similar_content
   * - imei
   * - imsi
   * 
   * @example
   * ip
   */
  ruleType?: string;
  static names(): { [key: string]: string } {
    return {
      context: 'context',
      libCode: 'libCode',
      libName: 'libName',
      positions: 'positions',
      ruleType: 'ruleType',
    };
  }

  static types(): { [key: string]: any } {
    return {
      context: 'string',
      libCode: 'string',
      libName: 'string',
      positions: { 'type': 'array', 'itemType': 'string' },
      ruleType: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.positions)) {
      $dara.Model.validateArray(this.positions);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ImAuditResponseBodyTextResultsResultResultsDetails extends $dara.Model {
  /**
   * @remarks
   * The category of the risk hit by the text. Valid values:
   * 
   * - spam: spam.
   * 
   * - ad: ad.
   * 
   * - politics: political content.
   * 
   * - terrorism: terrorist content.
   * 
   * - abuse: abusive content.
   * 
   * - porn: pornographic content.
   * 
   * - flood: flood.
   * 
   * - contraband: contraband.
   * 
   * - meaningless: meaningless content.
   * 
   * @example
   * porn
   */
  label?: string;
  /**
   * @remarks
   * The context information of the hit risk.
   */
  contexts?: ImAuditResponseBodyTextResultsResultResultsDetailsContexts[];
  static names(): { [key: string]: string } {
    return {
      label: 'Label',
      contexts: 'contexts',
    };
  }

  static types(): { [key: string]: any } {
    return {
      label: 'string',
      contexts: { 'type': 'array', 'itemType': ImAuditResponseBodyTextResultsResultResultsDetailsContexts },
    };
  }

  validate() {
    if(Array.isArray(this.contexts)) {
      $dara.Model.validateArray(this.contexts);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ImAuditResponseBodyTextResultsResultResults extends $dara.Model {
  /**
   * @remarks
   * The hit risk information. A single piece of text may hit multiple risk details.
   */
  details?: ImAuditResponseBodyTextResultsResultResultsDetails[];
  /**
   * @remarks
   * The category of the text spam detection result. Valid values:
   * 
   * - normal: Normal text.
   * 
   * - spam: Spam.
   * 
   * - ad: Advertising.
   * 
   * - politics: Political content.
   * 
   * - terrorism: Terrorism.
   * 
   * - abuse: Abuse.
   * 
   * - porn: Pornography.
   * 
   * - flood: Flooding.
   * 
   * - contraband: Contraband.
   * 
   * - meaningless: Meaningless content.
   * 
   * - customized: Custom (for example, matched a custom keyword).
   * 
   * @example
   * porn
   */
  label?: string;
  /**
   * @remarks
   * The confidence level score. Valid values: 0 (lowest confidence level) to 100 (highest confidence level). If suggestion is pass, a higher confidence level indicates a higher probability that the content is normal. If suggestion is review or block, a lower confidence level indicates a higher probability of a content violation.
   * 
   * > This value is for reference only. We strongly recommend that you do not use it in your business. Refer to the suggestion and label (or sublabel returned by some operations) results to determine whether there is a content violation.
   * 
   * @example
   * 99.90
   */
  rate?: number;
  /**
   * @remarks
   * The detection scenario.
   * 
   * @example
   * antispam
   */
  scene?: string;
  /**
   * @remarks
   * The recommended What to do next to execute. Valid values:
   * 
   * - pass: The text is normal and can be directly allowed.
   * 
   * - review: The text requires further manual review.
   * 
   * - block: The text is non-compliant and can be directly deleted or restricted from public access.
   * 
   * @example
   * block
   */
  suggestion?: string;
  static names(): { [key: string]: string } {
    return {
      details: 'details',
      label: 'label',
      rate: 'rate',
      scene: 'scene',
      suggestion: 'suggestion',
    };
  }

  static types(): { [key: string]: any } {
    return {
      details: { 'type': 'array', 'itemType': ImAuditResponseBodyTextResultsResultResultsDetails },
      label: 'string',
      rate: 'number',
      scene: 'string',
      suggestion: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.details)) {
      $dara.Model.validateArray(this.details);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class ImAuditResponseBodyTextResultsResult extends $dara.Model {
  /**
   * @remarks
   * The error code, which is the same as the HTTP status code. For more information, see [Error codes](https://help.aliyun.com/document_detail/29254.html).
   * 
   * @example
   * 200
   */
  code?: number;
  /**
   * @remarks
   * The moderated text, which corresponds to the text to be moderated in the request.
   * 
   * @example
   * This is a test text.
   */
  content?: string;
  /**
   * @remarks
   * The sequence number of the text.
   * 
   * @example
   * cfd33235-71a4-468b-8137-a5ffe323****
   */
  dataId?: string;
  /**
   * @remarks
   * The response message of the request.
   * 
   * @example
   * OK
   */
  msg?: string;
  /**
   * @remarks
   * The returned results. If the call is successful (code=200), the results contain one or more elements. Each element is a struct.
   */
  results?: ImAuditResponseBodyTextResultsResultResults[];
  /**
   * @remarks
   * The ID of the moderation task.
   * 
   * @example
   * txt6HB8NQoEbU@5fosnj2xVEM-1t****
   */
  taskId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'code',
      content: 'content',
      dataId: 'dataId',
      msg: 'msg',
      results: 'results',
      taskId: 'taskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'number',
      content: 'string',
      dataId: 'string',
      msg: 'string',
      results: { 'type': 'array', 'itemType': ImAuditResponseBodyTextResultsResultResults },
      taskId: 'string',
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

export class ImAuditResponseBodyTextResults extends $dara.Model {
  /**
   * @remarks
   * The text moderation results.
   */
  result?: ImAuditResponseBodyTextResultsResult[];
  static names(): { [key: string]: string } {
    return {
      result: 'result',
    };
  }

  static types(): { [key: string]: any } {
    return {
      result: { 'type': 'array', 'itemType': ImAuditResponseBodyTextResultsResult },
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

export class ImAuditResponseBody extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the queries per second (QPS) limit for image moderation is exceeded. Valid values:
   * - true: The limit is exceeded.
   * - false: The limit is not exceeded.
   * The default QPS limit for image moderation is 5.
   * 
   * @example
   * false
   */
  imageQuotaExceed?: boolean;
  /**
   * @remarks
   * The image moderation results. If the call is successful (code=200), the results contain one or more elements. For more information about the parameters, see [Return data of the image and text moderation API](https://help.aliyun.com/document_detail/268644.html).
   */
  imageResults?: ImAuditResponseBodyImageResults;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * 5210DBB0-E327-4D45-ADBC-0B83C8793421
   */
  requestId?: string;
  /**
   * @remarks
   * Indicates whether the queries per second (QPS) limit for text moderation is exceeded. Valid values:
   * - true: The limit is exceeded.
   * - false: The limit is not exceeded.
   * The default QPS limit for text moderation is 5.
   * 
   * @example
   * false
   */
  textQuotaExceed?: boolean;
  /**
   * @remarks
   * The text moderation results. If the call is successful (code=200), the results contain one or more elements. For more information about the parameters, see [Return data of the image and text moderation API](https://help.aliyun.com/document_detail/268644.html).
   */
  textResults?: ImAuditResponseBodyTextResults;
  static names(): { [key: string]: string } {
    return {
      imageQuotaExceed: 'ImageQuotaExceed',
      imageResults: 'ImageResults',
      requestId: 'RequestId',
      textQuotaExceed: 'TextQuotaExceed',
      textResults: 'TextResults',
    };
  }

  static types(): { [key: string]: any } {
    return {
      imageQuotaExceed: 'boolean',
      imageResults: ImAuditResponseBodyImageResults,
      requestId: 'string',
      textQuotaExceed: 'boolean',
      textResults: ImAuditResponseBodyTextResults,
    };
  }

  validate() {
    if(this.imageResults && typeof (this.imageResults as any).validate === 'function') {
      (this.imageResults as any).validate();
    }
    if(this.textResults && typeof (this.textResults as any).validate === 'function') {
      (this.textResults as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

