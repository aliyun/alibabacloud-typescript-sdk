// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class PublicPreCheckImageScanTaskRequest extends $dara.Model {
  /**
   * @remarks
   * The SHA-256 values of the image digests. Separate multiple SHA-256 values with commas (,).
   * 
   * @example
   * 6a5e103187b31a94592a47a5858617f7****
   */
  digests?: string;
  /**
   * @remarks
   * The IDs of the ACR image repository instances. Separate multiple instance IDs with commas (,).
   * 
   * @example
   * i-uf6j8vq9l4r5ntht****
   */
  instanceIds?: string;
  /**
   * @remarks
   * The region IDs of the images. Separate multiple region IDs with commas (,).
   * 
   * @example
   * cn-hangzhou
   */
  regionIds?: string;
  /**
   * @remarks
   * The types of image repositories. Separate multiple types with commas (,). Valid values:
   * 
   * - **acr**
   * - **harbor**
   * - **quay**
   * 
   * @example
   * acr
   */
  registryTypes?: string;
  /**
   * @remarks
   * The IDs of the image repositories. Separate multiple image repository IDs with commas (,).
   * 
   * @example
   * crr-vridcl4****
   */
  repoIds?: string;
  /**
   * @remarks
   * The names of the image repositories. Separate multiple image repository names with commas (,).
   * 
   * @example
   * centos
   */
  repoNames?: string;
  /**
   * @remarks
   * The namespaces of the image repositories. Separate multiple namespaces with commas (,).
   * 
   * @example
   * hanghai-namespace
   */
  repoNamespaces?: string;
  /**
   * @remarks
   * The ID of the member accounts (Alibaba Cloud account) in the resource folder.
   * > You can invoke the [DescribeMonitorAccounts](~~DescribeMonitorAccounts~~) operation to obtain this parameter.
   * 
   * @example
   * 127608589417****
   */
  resourceDirectoryAccountId?: number;
  /**
   * @remarks
   * The source IP address.
   * 
   * @example
   * 192.168.XX.XX
   */
  sourceIp?: string;
  /**
   * @remarks
   * The tags of the images. Separate multiple tags with commas (,).
   * 
   * @example
   * 0.2
   */
  tags?: string;
  static names(): { [key: string]: string } {
    return {
      digests: 'Digests',
      instanceIds: 'InstanceIds',
      regionIds: 'RegionIds',
      registryTypes: 'RegistryTypes',
      repoIds: 'RepoIds',
      repoNames: 'RepoNames',
      repoNamespaces: 'RepoNamespaces',
      resourceDirectoryAccountId: 'ResourceDirectoryAccountId',
      sourceIp: 'SourceIp',
      tags: 'Tags',
    };
  }

  static types(): { [key: string]: any } {
    return {
      digests: 'string',
      instanceIds: 'string',
      regionIds: 'string',
      registryTypes: 'string',
      repoIds: 'string',
      repoNames: 'string',
      repoNamespaces: 'string',
      resourceDirectoryAccountId: 'number',
      sourceIp: 'string',
      tags: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

