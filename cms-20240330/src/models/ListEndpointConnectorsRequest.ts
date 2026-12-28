// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class ListEndpointConnectorsRequest extends $dara.Model {
  /**
   * @remarks
   * The maximum number of endpoint connectors to return per page.
   * 
   * @example
   * 10
   */
  maxResults?: number;
  /**
   * @remarks
   * The configuration name used to filter endpoint connectors.
   * 
   * @example
   * demo-model
   */
  name?: string;
  /**
   * @remarks
   * The pagination token used to retrieve the next page of results. The value is a string. To retrieve the next page, pass the nextToken returned in the previous response.
   * 
   * @example
   * VGhpcy1pcy1hLXNhbXBsZQ==
   */
  nextToken?: string;
  /**
   * @remarks
   * The connector type used for filtering. Valid values: `model_service` (model service) and `agent_app` (agent application).
   * 
   * @example
   * model_service
   */
  type?: string;
  /**
   * @remarks
   * The name of the workspace where the endpoint connectors are queried.
   * 
   * @example
   * demo-workspace
   */
  workspace?: string;
  static names(): { [key: string]: string } {
    return {
      maxResults: 'maxResults',
      name: 'name',
      nextToken: 'nextToken',
      type: 'type',
      workspace: 'workspace',
    };
  }

  static types(): { [key: string]: any } {
    return {
      maxResults: 'number',
      name: 'string',
      nextToken: 'string',
      type: 'string',
      workspace: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

