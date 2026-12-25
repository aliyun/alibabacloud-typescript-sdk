// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class MarketingDiagnosisSummary extends $dara.Model {
  /**
   * @example
   * 0.42
   */
  brandMentionRate?: number;
  /**
   * @example
   * 示例科技
   */
  brandName?: string;
  /**
   * @example
   * 1795658460000
   */
  completedAt?: number;
  /**
   * @example
   * diagnosis_example001
   */
  diagnosisId?: string;
  /**
   * @example
   * https://example.com/
   */
  targetUrl?: string;
  /**
   * @example
   * bwb_example001
   */
  taskId?: string;
  static names(): { [key: string]: string } {
    return {
      brandMentionRate: 'BrandMentionRate',
      brandName: 'BrandName',
      completedAt: 'CompletedAt',
      diagnosisId: 'DiagnosisId',
      targetUrl: 'TargetUrl',
      taskId: 'TaskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      brandMentionRate: 'number',
      brandName: 'string',
      completedAt: 'number',
      diagnosisId: 'string',
      targetUrl: 'string',
      taskId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

