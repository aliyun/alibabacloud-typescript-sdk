// This file is auto-generated, don't edit it
import * as $dara from '@darabonba/typescript';


export class CreateImageRequestBuildConfigPackageInstallationScripts extends $dara.Model {
  /**
   * @remarks
   * The content of the script. When you specify package names, separate multiple package names with commas (,). To find the supported package names for a specific type, log on to the DataWorks console in the target region, go to the Image Management page, and view the package drop-down list when you create a custom image. For more information, see [Custom image](https://www.alibabacloud.com/help/en/dataworks/user-guide/custom-image/). If an unsupported package name is specified, error code 100701 (Not supported package name) is returned.
   * 
   * @example
   * requests
   */
  content?: string;
  /**
   * @remarks
   * The script type. Specify the value with the exact capitalization as the enumerated value. When you construct a request based on the response of an image query operation, use the corresponding enumerated value. For example, write PYTHON3 as Python3.
   * 
   * @example
   * Python3
   */
  type?: string;
  static names(): { [key: string]: string } {
    return {
      content: 'Content',
      type: 'Type',
    };
  }

  static types(): { [key: string]: any } {
    return {
      content: 'string',
      type: 'string',
    };
  }

  validate() {
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateImageRequestBuildConfig extends $dara.Model {
  /**
   * @remarks
   * The build type.
   * 
   * @example
   * PackageInstallation
   */
  buildType?: string;
  /**
   * @remarks
   * The list of pre-installation scripts. This parameter is required and must be a non-empty array when BuildType is set to PackageInstallation.
   */
  packageInstallationScripts?: CreateImageRequestBuildConfigPackageInstallationScripts[];
  static names(): { [key: string]: string } {
    return {
      buildType: 'BuildType',
      packageInstallationScripts: 'PackageInstallationScripts',
    };
  }

  static types(): { [key: string]: any } {
    return {
      buildType: 'string',
      packageInstallationScripts: { 'type': 'array', 'itemType': CreateImageRequestBuildConfigPackageInstallationScripts },
    };
  }

  validate() {
    if(Array.isArray(this.packageInstallationScripts)) {
      $dara.Model.validateArray(this.packageInstallationScripts);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateImageRequestSupported extends $dara.Model {
  /**
   * @remarks
   * The sub-module of the image. Valid values:
   * - Scheduler: DataStudio.
   * 
   * @example
   * Scheduler
   */
  module?: string;
  /**
   * @remarks
   * The list of task types supported by the image.
   */
  taskTypes?: string[];
  static names(): { [key: string]: string } {
    return {
      module: 'Module',
      taskTypes: 'TaskTypes',
    };
  }

  static types(): { [key: string]: any } {
    return {
      module: 'string',
      taskTypes: { 'type': 'array', 'itemType': 'string' },
    };
  }

  validate() {
    if(Array.isArray(this.taskTypes)) {
      $dara.Model.validateArray(this.taskTypes);
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

export class CreateImageRequest extends $dara.Model {
  /**
   * @remarks
   * The visibility of the image. Valid values:
   * - Public: The image is visible to all users.
   * - Private: The image is visible only to the creator.
   * 
   * @example
   * Public
   */
  accessibility?: string;
  /**
   * @remarks
   * The ID of the virtual private cloud (VPC) associated with the ACR instance. This parameter is required if you reference an ACR image.
   * 
   * @example
   * vpc-xxx
   */
  acrAssociatedVpcId?: string;
  /**
   * @remarks
   * The ACR instance ID. This parameter is required if you reference an ACR image.
   * 
   * @example
   * acr_instance_id
   */
  acrInstanceId?: string;
  /**
   * @remarks
   * The build configuration of the image. This parameter is required when ProviderType is set to DataWorks. If this parameter is missing, the operation returns error code 100701.
   */
  buildConfig?: CreateImageRequestBuildConfig;
  /**
   * @remarks
   * The client token for idempotence.
   * 
   * This parameter is required.
   * 
   * @example
   * dasfsd-94fqwe-da8d
   */
  clientToken?: string;
  /**
   * @remarks
   * The description of the image. The description can be up to 128 characters in length.
   * 
   * @example
   * create by xxxx
   */
  description?: string;
  /**
   * @remarks
   * Specifies whether to synchronize the image to MaxCompute. Specify this parameter when you reference an ACR image. Default value: false.
   * 
   * @example
   * false
   */
  enableSyncMaxCompute?: boolean;
  /**
   * @remarks
   * The URI of the image. This parameter is required if you reference an ACR image.
   * 
   * @example
   * registry-vpc.cn-beijing.cr.aliyuncs.com/namespace/image:0.1.0
   */
  imageUri?: string;
  /**
   * @remarks
   * The name of the image. The name can contain lowercase letters, digits, and underscores (_), and can be up to 128 characters in length.
   * 
   * This parameter is required.
   * 
   * @example
   * task_image_001
   */
  name?: string;
  /**
   * @remarks
   * The namespace of the image. If you reference a DataWorks official image, set this parameter to DataWorks Default.
   * 
   * This parameter is required.
   * 
   * @example
   * namespace_name
   */
  namespace?: string;
  /**
   * @remarks
   * The image ID provided by the image provider. This parameter is required if you reference a DataWorks official image.
   * 
   * @example
   * System_shell_20251201
   */
  providerImageId?: string;
  /**
   * @remarks
   * The reference type of the image. Valid values:
   * - ACR: ACR image repository.
   * - DataWorks: DataWorks official image.
   * 
   * This parameter is required.
   * 
   * @example
   * ACR
   */
  providerType?: string;
  /**
   * @remarks
   * The name of the image repository. If you reference a DataWorks official image, set this parameter to DataWorks Default.
   * 
   * This parameter is required.
   * 
   * @example
   * repo_name
   */
  repositoryName?: string;
  /**
   * @remarks
   * The sub-purpose of the image.
   * 
   * This parameter is required.
   */
  supported?: CreateImageRequestSupported;
  static names(): { [key: string]: string } {
    return {
      accessibility: 'Accessibility',
      acrAssociatedVpcId: 'AcrAssociatedVpcId',
      acrInstanceId: 'AcrInstanceId',
      buildConfig: 'BuildConfig',
      clientToken: 'ClientToken',
      description: 'Description',
      enableSyncMaxCompute: 'EnableSyncMaxCompute',
      imageUri: 'ImageUri',
      name: 'Name',
      namespace: 'Namespace',
      providerImageId: 'ProviderImageId',
      providerType: 'ProviderType',
      repositoryName: 'RepositoryName',
      supported: 'Supported',
    };
  }

  static types(): { [key: string]: any } {
    return {
      accessibility: 'string',
      acrAssociatedVpcId: 'string',
      acrInstanceId: 'string',
      buildConfig: CreateImageRequestBuildConfig,
      clientToken: 'string',
      description: 'string',
      enableSyncMaxCompute: 'boolean',
      imageUri: 'string',
      name: 'string',
      namespace: 'string',
      providerImageId: 'string',
      providerType: 'string',
      repositoryName: 'string',
      supported: CreateImageRequestSupported,
    };
  }

  validate() {
    if(this.buildConfig && typeof (this.buildConfig as any).validate === 'function') {
      (this.buildConfig as any).validate();
    }
    if(this.supported && typeof (this.supported as any).validate === 'function') {
      (this.supported as any).validate();
    }
    super.validate();
  }

  constructor(map?: { [key: string]: any }) {
    super(map);
  }
}

