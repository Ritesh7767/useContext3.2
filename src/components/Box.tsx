import { useTheme } from '../context/ThemeProvider'

const Box = () => {

    const {theme} = useTheme()

  return (
    <div className={`${theme && 'dark'} container`}>
        <p>Lorem ipsum, dolor sit amet consectetur adipisicing elit. Corporis ab animi aliquam error velit nemo nam est, asperiores dolore odio officiis repellat soluta neque. Minima cumque ab, modi id expedita beatae est incidunt fuga delectus vero perspiciatis ducimus at, molestias nisi! Beatae suscipit doloribus deleniti nobis? Asperiores, tempora nostrum cum itaque ipsam aut iste consectetur accusamus, iusto similique veritatis ut est maxime soluta, illo voluptates placeat odio exercitationem! Pariatur laudantium ducimus esse facilis maiores consequuntur obcaecati quo fugiat quod exercitationem! Amet, earum nulla! Illo accusantium, ab harum reiciendis commodi, possimus, voluptate labore placeat impedit earum asperiores rerum aperiam quas accusamus.</p>
    </div>
  )
}

export default Box