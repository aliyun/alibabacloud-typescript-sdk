// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class DeleteAlertRuleTemplateRequest extends $dara.Model {
  /**
   * @remarks
   * Specifies whether to force delete the custom alert rule template. If this parameter is set to `false`, the deletion is blocked if alert rule application records exist. If this parameter is set to `true`, this restriction is bypassed.
   * 
   * @example
   * false
   */
  forceDelete?: string;
  /**
   * @remarks
   * The primary key ID of the custom alert rule template to be deleted. The value must be a positive integer.
   * 
   * @example
   * 12345
   */
  id?: number;
  /**
   * @remarks
   * The business source (monitoring type). Valid values:
   * - CI: CloudInsight.
   * - CMS_ENT: Hybrid Cloud Monitoring.
   * 
   * @example
   * CI
   */
  lang?: string;
  /**
   * @remarks
   * The template UUID.
   * 
   * @example
   * template-12345678-1234-4abc-8def-123456789abc
   */
  uuid?: string;
  static names(): { [key: string]: string } {
    return {
      forceDelete: 'forceDelete',
      id: 'id',
      lang: 'lang',
      uuid: 'uuid',
    };
  }

  static types(): { [key: string]: any } {
    return {
      forceDelete: 'string',
      id: 'number',
      lang: 'string',
      uuid: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

