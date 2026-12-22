// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ApiTemplate extends $dara.Model {
  /**
   * @remarks
   * The API operation name.
   * 
   * @example
   * CreateCluster
   */
  apiName?: string;
  /**
   * @remarks
   * The template API operation parameters.
   * 
   * @example
   * content
   */
  content?: string;
  /**
   * @remarks
   * The region ID.
   * 
   * @example
   * cn-hangzhou
   */
  regionId?: string;
  /**
   * @remarks
   * The resource group ID.
   * 
   * @example
   * rg-acfmzabjyop****
   */
  resourceGroupId?: string;
  /**
   * @remarks
   * The template status.
   * 
   * @example
   * READY
   */
  status?: string;
  /**
   * @remarks
   * The template ID.
   * 
   * @example
   * AT-Af***
   */
  templateId?: string;
  /**
   * @remarks
   * The template name.
   * 
   * @example
   * datalakeTest1
   */
  templateName?: string;
  static names(): { [key: string]: string } {
    return {
      apiName: 'ApiName',
      content: 'Content',
      regionId: 'RegionId',
      resourceGroupId: 'ResourceGroupId',
      status: 'Status',
      templateId: 'TemplateId',
      templateName: 'TemplateName',
    };
  }

  static types(): { [key: string]: any } {
    return {
      apiName: 'string',
      content: 'string',
      regionId: 'string',
      resourceGroupId: 'string',
      status: 'string',
      templateId: 'string',
      templateName: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

