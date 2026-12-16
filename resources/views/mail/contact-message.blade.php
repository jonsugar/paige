<x-mail::message>
# New Camcoaching101 inquiry

**From:** {{ $name }}

**Email:** [{{ $email }}](mailto:{{ $email }})

**Message**

<x-mail::panel>
{!! nl2br(e($body)) !!}
</x-mail::panel>
</x-mail::message>
