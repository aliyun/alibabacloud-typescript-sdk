// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class MarketingDiagnosisSummary extends $dara.Model {
  /**
   * @remarks
   * The brand mention rate, as a percentage from 0 to 100, where 25 indicates 25%. This field is empty when the value is missing.
   * 
   * @example
   * 0.42
   */
  brandMentionRate?: number;
  /**
   * @remarks
   * The brand name used for analysis or diagnosis.
   * 
   * @example
   * Example Technology
   */
  brandName?: string;
  /**
   * @remarks
   * The diagnosis completion time, as a UNIX timestamp in milliseconds.
   * 
   * @example
   * 1795658460000
   */
  completedAt?: number;
  /**
   * @remarks
   * The ID of the diagnosis record.
   * 
   * @example
   * diagnosis_example001
   */
  diagnosisId?: string;
  /**
   * @remarks
   * The web address of the diagnosis target.
   * 
   * @example
   * https://example.com/
   */
  targetUrl?: string;
  /**
   * @remarks
   * The task ID used to query the processing progress.
   * 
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

