// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class GetImageIncomeTaxDetectionTaskResultResponseBodyItemsCoordinates extends $dara.Model {
  /**
   * @remarks
   * The X-coordinate of the upper-left corner (pixels).
   * 
   * @example
   * 928
   */
  x1?: number;
  /**
   * @remarks
   * The X-coordinate of the lower-right corner of the bounding box (pixels).
   * 
   * @example
   * 1147
   */
  x2?: number;
  /**
   * @remarks
   * The Y-coordinate of the upper-left corner (pixels).
   * 
   * @example
   * 792
   */
  y1?: number;
  /**
   * @remarks
   * The Y-coordinate of the lower-right corner of the bounding box (pixels).
   * 
   * @example
   * 847
   */
  y2?: number;
  static names(): { [key: string]: string } {
    return {
      x1: 'X1',
      x2: 'X2',
      y1: 'Y1',
      y2: 'Y2',
    };
  }

  static types(): { [key: string]: any } {
    return {
      x1: 'number',
      x2: 'number',
      y1: 'number',
      y2: 'number',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetImageIncomeTaxDetectionTaskResultResponseBodyItems extends $dara.Model {
  /**
   * @remarks
   * The text description of the abnormal item.
   * 
   * @example
   * Month sequence anomaly: 2022-05 -> 2022-11 (should be in descending or equal order)
   */
  abnormalItem?: string;
  /**
   * @remarks
   * The bounding box position of the abnormal item in the image. May be an empty array for image-wide abnormalities.
   */
  coordinates?: GetImageIncomeTaxDetectionTaskResultResponseBodyItemsCoordinates[];
  /**
   * @remarks
   * The detection stage identifier for the abnormality.
   * 
   * @example
   * stage2
   */
  stage?: string;
  static names(): { [key: string]: string } {
    return {
      abnormalItem: 'AbnormalItem',
      coordinates: 'Coordinates',
      stage: 'Stage',
    };
  }

  static types(): { [key: string]: any } {
    return {
      abnormalItem: 'string',
      coordinates: { 'type': 'array', 'itemType': GetImageIncomeTaxDetectionTaskResultResponseBodyItemsCoordinates },
      stage: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.coordinates)) {
      $dara.Model.validateArray(this.coordinates);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class GetImageIncomeTaxDetectionTaskResultResponseBody extends $dara.Model {
  /**
   * @remarks
   * **The business error code.** The value "OK" is returned if the request is successful.
   * 
   * @example
   * OK
   */
  code?: string;
  /**
   * @remarks
   * **The HTTP status code.** The value 200 is returned if the request is successful.
   * 
   * @example
   * 200
   */
  httpStatusCode?: number;
  /**
   * @remarks
   * **The list of detected abnormal items.** Returned only when `Status` is `succeeded`. An empty array indicates that no abnormal items are detected.
   */
  items?: GetImageIncomeTaxDetectionTaskResultResponseBodyItems[];
  /**
   * @remarks
   * The failure reason when the task fails.
   * 
   * @example
   * poll timeout: no result within 30m0s
   */
  message?: string;
  /**
   * @remarks
   * The request ID.
   * 
   * @example
   * A1B2C3D4-E5F6-7890-ABCD-EF1234567890
   */
  requestId?: string;
  /**
   * @remarks
   * The raw downstream detection result (extend.result string) for troubleshooting and passing through new fields.
   * 
   * @example
   * {"items": []}
   */
  result?: string;
  /**
   * @remarks
   * **The task status.** Valid values: `running` (in progress), `succeeded` (completed), `failed` (failed).
   * 
   * @example
   * succeeded
   */
  status?: string;
  /**
   * @remarks
   * Indicates whether the request was successful.
   * 
   * @example
   * true
   */
  success?: boolean;
  /**
   * @remarks
   * **The task ID.**
   * 
   * @example
   * f47ac10b-58cc-4372-a567-0e02b2c3d479
   */
  taskId?: string;
  static names(): { [key: string]: string } {
    return {
      code: 'Code',
      httpStatusCode: 'HttpStatusCode',
      items: 'Items',
      message: 'Message',
      requestId: 'RequestId',
      result: 'Result',
      status: 'Status',
      success: 'Success',
      taskId: 'TaskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      code: 'string',
      httpStatusCode: 'number',
      items: { 'type': 'array', 'itemType': GetImageIncomeTaxDetectionTaskResultResponseBodyItems },
      message: 'string',
      requestId: 'string',
      result: 'string',
      status: 'string',
      success: 'boolean',
      taskId: 'string',
    };
  }

  validate() {
    if(Array.isArray(this.items)) {
      $dara.Model.validateArray(this.items);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

