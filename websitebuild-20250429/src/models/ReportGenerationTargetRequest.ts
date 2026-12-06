// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ReportGenerationTargetRequest extends $dara.Model {
  /**
   * @remarks
   * The ID of the business instance to which the generation task belongs. Required. The value must be 1 to 96 characters in length and can contain letters, digits, periods, underscores, colons, and hyphens.
   * 
   * This parameter is required.
   * 
   * @example
   * WS20261206090000000001
   */
  bizId?: string;
  /**
   * @remarks
   * The event ID. It is used only for event association and can vary across different retries of the same task. Required. The value must be 1 to 96 characters in length and can contain letters, digits, periods, underscores, colons, and hyphens.
   * 
   * This parameter is required.
   * 
   * @example
   * event-20261206-001
   */
  eventId?: string;
  /**
   * @remarks
   * The target of the generation task. Required. Valid values: WXZ_1_0 and YUNQI_NATIVE.
   * 
   * This parameter is required.
   * 
   * @example
   * YUNQI_NATIVE
   */
  generationTarget?: string;
  /**
   * @remarks
   * The ID of the partner application bound to the business instance in the current environment. Required. The value must be 1 to 96 characters in length and can contain letters, digits, periods, underscores, colons, and hyphens.
   * 
   * This parameter is required.
   * 
   * @example
   * app-example-001
   */
  providerAppId?: string;
  /**
   * @remarks
   * The ID of the generation task in the partner application. Keep this value consistent during retries. Required. The value must be 1 to 96 characters in length and can contain letters, digits, periods, underscores, colons, and hyphens.
   * 
   * This parameter is required.
   * 
   * @example
   * generation-task-001
   */
  providerTaskId?: string;
  static names(): { [key: string]: string } {
    return {
      bizId: 'BizId',
      eventId: 'EventId',
      generationTarget: 'GenerationTarget',
      providerAppId: 'ProviderAppId',
      providerTaskId: 'ProviderTaskId',
    };
  }

  static types(): { [key: string]: any } {
    return {
      bizId: 'string',
      eventId: 'string',
      generationTarget: 'string',
      providerAppId: 'string',
      providerTaskId: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

