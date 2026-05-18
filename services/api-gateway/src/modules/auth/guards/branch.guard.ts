import {
    CanActivate,
    ExecutionContext,
    Injectable,
} from '@nestjs/common';

@Injectable()
export class BranchGuard
  implements CanActivate
{
  canActivate(
    context: ExecutionContext,
  ) {
    const request =
      context.switchToHttp().getRequest();

    const user =
      request.user;

    const branchId =
      request.body.branchId ||
      request.params.branchId;

    if (!branchId) {
      return true;
    }

    return (
      user.branchId === branchId
    );
  }
}
