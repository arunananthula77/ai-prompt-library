from django.shortcuts import render
from .models import Prompt 

def prompt_list(request):
    prompts = Prompt.objects.all().values()
    return JsonResponse(list(prompts), safe=False)