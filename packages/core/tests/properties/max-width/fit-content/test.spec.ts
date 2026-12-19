import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { browserslist: 'firefox 93' }],
  reject: [
    {
      code: stripIndent`
        #id {
          max-width: fit-content;
        }
      `,
      column: 14,
      endColumn: 25,
      endLine: 2,
      line: 2,
      message: messages.partiallySupported(
        'properties.max-width.fit-content',
        '"fit-content" value specified as max-width',
        'Firefox 93',
        'Firefox implements the definitions given in CSS3 Basic Box. This defines <code>available</code> and not <code>fit-available</code>. Also, the definition of <code>fit-content</code> is simpler than in CSS3 Sizing.',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/max-width',
      ),
    },
  ],
});
