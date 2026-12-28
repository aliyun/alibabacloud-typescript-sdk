// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListAlertRuleTemplatesRequest extends $dara.Model {
  /**
   * @remarks
   * The UUID of the alert rule template.
   * 
   * @example
   * a1b2c3d4-e5f6-7890-1234-567890abcdef
   */
  alertRuleTemplateId?: string;
  /**
   * @remarks
   * The business source (monitoring type). Valid values:
   * - CI: CloudInsight.
   * - CMS_ENT: Hybrid Cloud Monitoring.
   * 
   * @example
   * CMS_ENT
   */
  bizSource?: string;
  /**
   * @remarks
   * Specifies whether to include the detailed information of the templates. If this parameter is set to false, only the alertTemplateId, displayNameCn, displayNameEn, descriptionCn, and descriptionEn fields are returned.
   * 
   * @example
   * true
   */
  includeDetails?: boolean;
  /**
   * @remarks
   * The maximum number of results to return per request.
   * 
   * @example
   * 50
   */
  maxResults?: number;
  /**
   * @remarks
   * The page number to query. The value starts from 1 and is passed as a string. When you query the next page based on the previous response, pass the page number before the first hyphen in the nextToken value of the response.
   * 
   * @example
   * 2
   */
  nextToken?: string;
  static names(): { [key: string]: string } {
    return {
      alertRuleTemplateId: 'alertRuleTemplateId',
      bizSource: 'bizSource',
      includeDetails: 'includeDetails',
      maxResults: 'maxResults',
      nextToken: 'nextToken',
    };
  }

  static types(): { [key: string]: any } {
    return {
      alertRuleTemplateId: 'string',
      bizSource: 'string',
      includeDetails: 'boolean',
      maxResults: 'number',
      nextToken: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

