import { NextRequest, NextResponse } from 'next/server'
// import { supabase } from '@/lib/supabase'

export async function POST(request: NextRequest) {
  try {
    const { email } = await request.json()

    if (!email || !email.includes('@')) {
      return NextResponse.json(
        { error: '유효한 이메일 주소를 입력해주세요.' },
        { status: 400 }
      )
    }

    // For demo purposes, we'll just log the email
    // In production, you would save this to Supabase
    console.log('Email signup:', email)

    // Uncomment this when you have Supabase configured:
    // const { data, error } = await supabase
    //   .from('email_signups')
    //   .insert([{ email }])
    //   .select()

    // if (error) {
    //   console.error('Supabase error:', error)
    //   return NextResponse.json(
    //     { error: '서버 오류가 발생했습니다. 잠시 후 다시 시도해주세요.' },
    //     { status: 500 }
    //   )
    // }

    return NextResponse.json(
      {
        message: '성공적으로 신청되었습니다!',
        data: { email }
      },
      { status: 200 }
    )
  } catch (error) {
    console.error('API error:', error)
    return NextResponse.json(
      { error: '서버 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}