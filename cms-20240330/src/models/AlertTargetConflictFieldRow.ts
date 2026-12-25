// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';
import { AlertTargetConflictFieldValue } from "./AlertTargetConflictFieldValue";


export class AlertTargetConflictFieldRow extends $dara.Model {
  /**
   * @remarks
   * 按检测时的真实内容比较；旧结果即使两侧遮罩值相同，本字段仍可能为 true。
   */
  different?: boolean;
  /**
   * @remarks
   * 用于定位保存字段行的不透明引用；与 pathSegments 中的字段路径原文分开，不是业务值。
   */
  fieldRef?: string;
  /**
   * @remarks
   * 检测时保存的字段标签；新检测不脱敏，供纯文本渲染。
   */
  label?: string;
  /**
   * @remarks
   * 保存的左侧候选字段存在性、显示值和历史兼容遮罩标志；新检测保留原值及类型，masked 固定为 false。
   */
  left?: AlertTargetConflictFieldValue;
  /**
   * @remarks
   * 检测时保存的字段路径段，包含静态字段名与动态键原文；新检测不脱敏，不替换为安全别名。
   */
  pathSegments?: string[];
  /**
   * @remarks
   * 保存的右侧候选字段存在性、显示值和历史兼容遮罩标志；新检测保留原值及类型，masked 固定为 false。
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

