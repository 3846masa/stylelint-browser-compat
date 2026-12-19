/* eslint-disable sort/object-properties */
import { stripIndent } from 'common-tags';

import { messages } from '~/messages';
import { getTestRule } from '~/test_utils';

const testRule = getTestRule();

testRule({
  config: [true, { allow: { features: ['properties.corner-shape'] }, browserslist: 'ie 8' }],
  reject: [
    {
      code: stripIndent`
        #id {
          corner-shape: squircle;
        }
      `,
      line: 2,
      column: 17,
      endLine: 2,
      endColumn: 25,
      message: messages.rejected(
        'types.corner-shape-value.squircle',
        '"squircle" corner shape',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/corner-shape-value',
      ),
    },
    {
      code: stripIndent`
        #id {
          corner-shape: squircle;
        }
      `,
      line: 2,
      column: 17,
      endLine: 2,
      endColumn: 25,
      message: messages.rejected(
        'properties.corner-shape.squircle',
        '"squircle" value specified as corner-shape',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Properties/corner-shape',
      ),
    },
    {
      code: stripIndent`
        #id {
          corner-shape: squircle;
        }
      `,
      line: 2,
      column: 17,
      endLine: 2,
      endColumn: 25,
      message: messages.rejected(
        'types.corner-shape-value',
        'corner shape value',
        'IE 8',
        'https://developer.mozilla.org/docs/Web/CSS/Reference/Values/corner-shape-value',
      ),
    },
  ],
});
