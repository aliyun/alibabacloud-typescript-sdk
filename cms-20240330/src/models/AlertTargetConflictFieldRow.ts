// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { AlertTargetConflictFieldValue } from "./AlertTargetConflictFieldValue";


export class AlertTargetConflictFieldRow extends $dara.Model {
  /**
   * @remarks
   * Indicates whether the actual content differs based on the comparison at the time of detection. For legacy results, this field may still be true even if the masked values on both sides are identical.
   * 
   * @example
   * true
   */
  different?: boolean;
  /**
   * @remarks
   * The opaque reference used to locate the saved field row. It is separate from the original field path text in pathSegments and is not a business value.
   * 
   * @example
   * config.url
   */
  fieldRef?: string;
  /**
   * @remarks
   * The field label saved during detection. New detections are not masked and are used for plain text rendering.
   * 
   * @example
   * Webhook URL
   */
  label?: string;
  /**
   * @remarks
   * The saved existence, display value, and legacy-compatible masking flag of the left candidate field. New detections retain the original value and type, and the masked flag is fixed to false.
   */
  left?: AlertTargetConflictFieldValue;
  /**
   * @remarks
   * The field path segments saved during detection, which include static field names and original dynamic keys. New detections are not masked or replaced with secure aliases.
   */
  pathSegments?: string[];
  /**
   * @remarks
   * The saved existence, display value, and legacy-compatible masking flag of the right candidate field. New detections retain the original value and type, and the masked flag is fixed to false.
   */
  right?: AlertTargetConflictFieldValue;
  static names(): { [key: string]: string } {
    return {
      different: 'different',
      fieldRef: 'fieldRef',
      label: 'label',
      left: 'left',
      pathSegments: 'pathSegments',
      right: 'right',
    };
  }

  static types(): { [key: string]: any } {
    return {
      different: 'boolean',
      fieldRef: 'string',
      label: 'string',
      left: AlertTargetConflictFieldValue,
      pathSegments: { 'type': 'array', 'itemType': 'string' },
      right: AlertTargetConflictFieldValue,
    };
  }

  validate() {
    if(this.left && typeof (this.left as any).validate === 'function') {
      (this.left as any).validate();
    }
    if(Array.isArray(this.pathSegments)) {
      $dara.Model.validateArray(this.pathSegments);
    }
    if(this.right && typeof (this.right as any).validate === 'function') {
      (this.right as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

