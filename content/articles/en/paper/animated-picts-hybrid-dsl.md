---
type: paper
title: "2026 Paper Notes on 《Animated Pictures for Slide Presentations: From the Shallows to the Depths of a Domain-Specific Language》: Does a DSL Have to Choose Between Shallow and Deep?"
date: 2026-12-29
written: 2026-11-28 ~ 2026-12-29
categories: [Paper, DSL]
excerpt: The authors build slide animations with Pict, a DSL embedded in Rhombus. Starting from a shallow embedding, they add a time box, identity, dependencies, and rebuild, arriving at a hybrid embedding that keeps the host language's flexibility while letting pictures be found and replaced inside their structure.
---

**Original paper**: [Animated Pictures for Slide Presentations: From the Shallows to the Depths of a Domain-Specific Language (Functional Pearl)](https://dl.acm.org/doi/pdf/10.1145/3828692) (Oliver Flatt, Robert Bruce Findler, Matthew Flatt, ICFP 2026)

**Authors' demo code (paper artifact)**: [oflatt/pict-demo](https://github.com/oflatt/pict-demo)

## Introduction

This paper designs a domain-specific language (DSL) for building and composing animated pictures on slides, so that presenters can control slide animations programmatically.

The authors care about more than just producing animations:

- How can pictures and animations be described in code?
- How can pictures and animations be composed naturally?
- How can the program structure inside a picture be manipulated?
- Which features should the DSL provide, and which should be left to the host language?

The paper's storyline can be condensed into:

1. **Shallow embedding**: keeps the flexibility of host-language functions, but makes it hard to manipulate the internal structure afterward.
2. **Deep embedding**: preserves structure, but a full deep embedding would mean re-expressing the host language's features inside the DSL, which costs too much.
3. **Hybrid embedding**: keeps the functions while adding the structural information that is actually needed.
4. **Identity + Children + Dependencies + Rebuild**: support finding, replacing, and rebuilding pictures.
5. **Animation composition and Magic Move**: show the applications this abstraction supports.

## Background

### DSL, Host Language, and Embedding

- Domain-specific language (DSL): a language or abstract model built for one problem domain. Pict, in this paper, is a DSL for drawing and animating slides.
- Host language: the general-purpose language that hosts and implements an embedded DSL. Here it is Rhombus.
- Embedding: instead of building a standalone compiler or interpreter (as CSS or D3 do), the DSL's syntax and features are embedded in an existing host language, reusing its variables, functions, control flow, macro system, and type checking.

Embeddings come in two kinds, shallow and deep. The examples below use a simplified, hypothetical JavaScript representation to show the difference; they are not the paper's Rhombus implementation.

### Shallow Embedding

Host-language constructs are used directly as the DSL's operations. Operations are represented and composed as host-language functions, and calling one directly produces its result.

- Uses host-language values directly; functions are black boxes from the outside.
- Gets the full expressive power of the host language (e.g., arithmetic, macros).
- Easy to compose, and easy to add new operations.
- Examples in Pict: ellipse, beside, wiggle.

```
const move = (scene) => {
  // return the moved scene
};

const fadeIn = (scene) => {
  // return the faded-in scene
};

const animation = (scene) => fadeIn(move(scene));
```

### Deep Embedding

DSL operations are represented as a data structure (e.g., an ADT) and then interpreted by an interpreter. Host-language values represent only the DSL's syntax, so they affect the final result only indirectly, through the AST. Because the operations themselves are kept, they can be analyzed, modified, or optimized further.

- Makes introspection of the program easy.
- Makes it easy to add new interpretations.
- After the program is built, the AST can still be traversed for analysis, optimization, or program transformation.
- Examples in Pict: replace, magic_move.

```
const animation = [
  { type: "move" },
  { type: "fadeIn" }
];
```

```
const animation = [
  ...moveAnimation,
  ...fadeInAnimation
];
```

This data means nothing by itself; it only takes effect once an interpreter reads it:

```
function interpret(animation, scene) {
  return animation.reduce((result, operation) => {
    if (operation.type === "move") {
      return move(result);
    }
    if (operation.type === "fadeIn") {
      return fadeIn(result);
    }
    return result;
  }, scene);
}
```

### How They Differ

|           | Shallow                                                                                  | Deep                                                                                        |
| --------- | ---------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------- |
| Extension | Compose existing functions into new operations without changing the DSL's representation | Add interpreters that read the same program differently without changing the data structure |
| Flow      | Functions → function composition → effect                                                | Data → data composition → interpreted by an interpreter                                     |
| Essence   | The operation is the program's actual behavior                                           | The operation is first represented as data, and the interpreter gives it meaning            |

## Research Questions

### Building Animations in the Shallows

Pictures are created and composed with functions, and rhombusblock renders code syntax as a picture.
For example: make the code picture of `1 + 2` gradually turn into its result, `3`.

Next, make_overlay is defined so that either code pictures or result pictures can be composed into a picture by the same function.

Then make_morph controls the transparency of two pictures, so the code picture fades out while the result picture fades in.

### Limits of the Shallow Approach

Example animation: place an ellipse beside a rotated triangle, then evaluate step by step.

1. ellipse(...) + triangle(...).rotate(...): both parts show code.
2. Ellipse code → ellipse picture: the triangle is still code.
3. Triangle code → triangle picture: the ellipse is already a picture; now the triangle is replaced.
4. Ellipse picture + triangle picture: both parts are evaluated.

**Problem**: representing animations as parameterized host-language functions doesn't fit well with the existing picture composition operations.

#### Problem A: You Have to Compute Animation Time Yourself

In make_morph(n, from, to), n is the animation progress from 0 to 1.

But the whole animation has several stages:

- First half: the ellipse transforms.
- Second half: the triangle transforms.

If the whole animation runs from 0 to 1, you have to work out when each sub-animation starts and ends, and how to convert that into the local progress make_morph expects.

- Global time: the time of the whole animation.
- Local time: a sub-animation's own time.

#### Problem B: You Have to Write the Animation Inside-Out

Say the original structure is beside(ellipse, rotate(triangle)).

To replace the triangle, you first handle the innermost triangle, then wrap it in rotate, and only then put it into beside.

Every time you want to change a subexpression, you have to rewrap its whole outer structure, which gets tedious fast.

#### The Fix: Adding animate

- Originally a plain function `fun(n) → Pict`: takes a time and produces the picture at that moment.
- Wrapped with animate as `animate(fun(n) → Pict)`: turns the time-based picture function into an animated picture.
- Animated pictures can still use picture operations, e.g., `beside(ellipse_anim, another_pict)`.

animate wraps a function that produces pictures over time as an animated picture (Animated Pict), so animations can keep using the picture DSL's existing operations, such as beside and overlay, without a separate set of animation-only combinators.

This lets time-parameterized picture functions rejoin Pict's composition abstraction, while the animation composition mechanisms introduced later handle the timing between animation stages.

### Structural Manipulation Needs Deep Embedding Capabilities

What Problem B needs is the ability to replace a subexpression directly inside an already-built picture while keeping the outer structure. The authors illustrate this need with `replace`:

```
def step1 = fish_code.replace(ellipse_code, ellipse_val)
```

Extending replace: turning a static part into an animation

```
fish_code.replace(
  ellipse_code,
  wiggle(ellipse_code)
)
```

replace doesn't just change how the picture is drawn; it replaces a sub-picture in the Pict structure and rebuilds the parent pictures that depend on it.

For example, when the triangle in rotate(triangle) is replaced, the rotate operation is still there after the parent is rebuilt. That means a Pict has to keep enough internal structure, which is exactly what deep embeddings are good at.

But a shallow Pict mainly stores drawing functions, not a structure tree, so an already-built Pict can't be traversed and modified directly, which makes replace hard to implement.

### Why Not Just Use a Deep Embedding?

A deep embedding could traverse the AST and replace subexpressions, but the Pict DSL lets users pass ordinary Rhombus functions. A full deep embedding would have to bring all of Rhombus's language features into the DSL, which costs too much.

## Methodology: Hybrid Embedding

### Core Design

The paper adopts neither a purely shallow nor a purely deep embedding, but combines traits of both:

- Shallow: keep the host language's functions and composition, so developers can build pictures and animations with ordinary Rhombus code.
- Deep: additionally store a Pict's structural information, so the system can find, replace, and rebuild sub-pictures inside it.

So besides its drawing functions, a Pict also carries Identity, Children, Dependencies, and Rebuild.

This design lets Pict keep the host language's flexibility while also supporting operations on picture structure. The next question is: **to keep both functional flexibility and structural manipulation, what exactly does Pict add?**

### How Pict Is Implemented

#### Pict and the Bounding Box

```
class Pict(width :: Real,
    height :: Real,
    draw :: (Surface, Real, Real)-> Void,
    ....) // additional fields elided, for now
```

| Field  | Meaning                                              |
| ------ | ---------------------------------------------------- |
| width  | Picture width                                        |
| height | Picture height                                       |
| draw   | Function that draws the picture onto a given surface |

This is a simplified definition the authors use to explain the design; users actually create Picts through functions like rectangle and beside.

Taking beside(left, right) as an example, it creates a new Pict:

- width: the sum of the left and right widths.
- height: the larger of the two heights.
- draw: combines the two drawing functions so the right picture follows the left one.

The bounding box is the reference area a picture uses for layout. It is separate from what is actually drawn and need not match the drawn area; drawing outside the bounding box doesn't necessarily affect how pictures are arranged or spaced.

#### Animation and Time

To support animation, a notion of time has to be added to the picture representation.

Time is described with:

- Epoch: the unit of animation time, indicating which stage the animation is in.
- Extent: how many seconds the transition in each epoch lasts.
- Duration: how many epochs a Pict spans; a property of the Pict itself.

For example, take an animated Pict with:

- Duration = 3: the animation spans 3 epochs.
- Extent = 0.5 seconds: each epoch's transition takes 0.5 seconds.
- Epoch = 1: it is currently at epoch 1.

Epoch is where playback currently is, while Extent and Duration are settings of the animation itself.

Duration defines a time box, analogous to the bounding box. This is a key analogy in how the authors design the animation abstraction:

| Concept      | Purpose                               |
| ------------ | ------------------------------------- |
| Bounding box | Reference area for composing in space |
| Time box     | Reference range for composing in time |

Duration doesn't mean a Pict can never draw outside that range; it provides a reference range for composing animations.

A Time value represents a point in an animation:

```
class Time(epoch :: Int, n :: Real.in(0, 1))
```

- epoch: which time unit the animation is in.
- n: the progress within that epoch, from 0 to 1.

For example, Time(0, 0.5) means halfway through epoch 0.

Because a picture's size and drawing can change during an animation:

- width and height become width_at and height_at, which give the size at a given time.
- draw becomes draw_at, which gives the drawing function at a given time.

```
class Pict(
    width_at :: Time -> Real,
    height_at :: Time -> Real,
    draw_at :: Time -> (Surface, Real, Real) -> Void,
    duration,
    extent,
    ...
)
```

The width and height properties are still kept, returning the size at Time(0, 0).

```
property width: width_at(Time(0, 0))
property height: height_at(Time(0, 0))
```

Static pictures and animations:

- Static picture: its size doesn't change over time; Duration is 1 and Extent is 0.
- animate: creates a single-epoch animation with a configurable transition time.
- switch: combines several animations into one spanning multiple epochs.

Animation composition operations let animations play in sequence, persist, or transform:

- switch (sequential composition): chains animations so each starts after the previous one ends. Just as beside arranges pictures in space, switch arranges animations in time.
- sustain (continuation): takes a snapshot at the end of the animation and extends it into a newly added epoch, keeping the last frame visible before the next epoch and letting a shorter animation line up with a longer one.
- morph (transformation): gradually turns one picture into another, creating a visual transition instead of an abrupt switch.

When several animations are combined, they may have different durations and extents; concurrent normalizes the timing of several Picts so they all share the same duration and extent.

#### Identity and Children

To support replace, a Pict needs to identify and locate the sub-pictures inside it.

- Identity: a Pict's construction identity, which tells objects apart even when their structure or appearance is the same.
- Children: records a Pict's sub-pictures along with their transformations (position, scale, rotation, etc.), making explicit the placement information that was implicit in the drawing function.
- Launder: keeps a picture's size and drawing but gives it a new identity and hides its children.

#### Children vs. Dependencies

The two aren't necessarily the same:

- Children: the sub-pictures (and their positions) that can be found at a given time through Finding; they may change over time.
- Dependencies: the pictures a Pict depended on when it was built, which can be replaced and rebuilt; they must be declared up front.

Children are for finding pictures; dependencies are for replacing and rebuilding them.

Dependencies have to be known up front because a replacement may change an animation's duration.[^1]

#### Rebuilding Picts

Finding only locates sub-pictures and their positions; it can't change the parent's original drawing function.
When a sub-picture is replaced, the parent's size and layout may change too, so the parent has to be rebuilt.

Pict adds two mechanisms:

- Dependencies: the sub-pictures a Pict depended on when it was built.
- Rebuild: takes the replaced sub-pictures, re-runs the construction logic, and produces a new Pict.

For example, beside's rebuild calls beside again, recomputing the sub-pictures' positions and the overall size.

Custom functions can also support replacement through rebuildable: declare the dependencies, and put the operations that must be recomputed from the replaced pictures inside the rebuild function. animate can declare dependencies too, so an animation can be rebuilt after a Pict it depends on is replaced.

#### Replacing Picts

replace doesn't edit the final rendered output; it uses structural information to rebuild the affected Picts:

1. Find the target: locate the Pict to replace by its identity, then follow the dependencies to find the affected Picts.
2. Replace the sub-picture: swap the original Pict for the new one.
3. Rebuild the parents: follow the dependency relationships and re-run the construction with rebuild.
4. Produce the new Pict: keep the original composition and update only the replaced content.

Pict.replace(from, to) recursively traverses the dependencies, replacing from with to wherever it is found and rebuilding the parents along the dependency paths.

- A Pict that doesn't depend on from isn't rebuilt.
- A rebuilt Pict keeps its original rebuild function and identity, so find_rebuilt can find the latest version of a replaced picture by comparing identities.

This lets a step-by-step animation still find the next subexpression to process even after earlier replacements have changed the picture's structure.

## Applications

### Automating Evaluation

So that each code example doesn't need hand-built code pictures, result pictures, and animation steps, the authors use Rhombus macros to build eval_steps.

eval_steps automatically produces:

- A code picture of the whole expression.
- For each evaluation step, the subexpression picture and its result picture.

Using the fish as an example:

```
def [fish_code :: Pict, fish_steps :: List.of(List.of(Pict))]:
  eval_steps:
    overlay(ellipse(~width: 50,
                    ~height: 25,
                    ~fill: "lightblue"),
            ~dx: 30, ~dy: 0,
            triangle(~size: 25,
                     ~fill: "lightblue")
              .rotate(1/2 * math.pi))
```

eval_steps records each step's [from, to] from the inside out, following the AST:

1. Code picture of `ellipse(...)` → blue ellipse
2. Code picture of `triangle(...)` → blue triangle
3. Code picture of `[blue triangle].rotate(...)` → rotated triangle
4. Code picture of the whole `overlay(...)` → the finished fish

These steps are then handed to the animation code and played one by one.

**Design takeaway**:
Not every feature needs to live in the DSL. Recording evaluation steps automatically can be done with the host language's macros, without extending the Pict DSL.

### Magic Move

Keynote's Magic Move:

1. Duplicate a slide.
2. Change objects on the second slide, e.g., move, resize, or recolor them, or add and remove objects.
3. Apply Magic Move, and the software generates the animation between the two slides.

The idea behind the implementation:

1. Compare the start and end pictures to find the sub-pictures that correspond to each other.
2. Common pictures: compute the change in position and size to produce move-and-scale animations.
3. Objects that exist in only one of the pictures: fade them in or out with morph.

To get a similar effect, define an equivalence relation between Picts that decides whether two Picts correspond. magic_move works like this:

1. Scan all child nodes in the start (from) and end (to) pictures.
2. Match identical objects on both sides by the identity assigned during construction.
3. Get each object's 2D affine transformation matrix (position and size) in both pictures.
4. Turn the from object into an animation that moves and scales toward the to state, and turn the to object into an animation that starts from the from object's position and size.
5. Combine the two into a morph: the overlapping trajectories give smooth movement and scaling, while the from object fades out and the to object fades in.

**Why it matters**:
Instead of hand-computing each object's animation, you provide the start and end pictures and magic_move generates the animation; it also lets separately built parts of a slide be combined afterward.

### Examples

The following come from the authors' demo code; the figures are screenshots of the output.

#### hilite: A Custom Replaceable Operation with rebuildable

```
fun hilite(p :: Pict) :: Pict:
  rebuildable(
    ~deps: [p],
    fun (~deps: [p :: Pict]):
      rectangle(~around: p.pad(3), ~fill: "yellow", ~refocus: p)
  )
```

hilite puts a yellow box behind a picture. Because it declares `~deps: [p]`, the box is rebuilt when p is replaced:

```
def short_text = text("short").scale(3)
def long_text = text("a much longer string").scale(3)
def hi_short = hilite(short_text)
def hi_long = hi_short.replace(short_text, long_text)
```

<figure>
  <img src="/images/articles/animated-picts-hybrid-dsl/hilite-after-replace.png" alt="Top: the word short inside a yellow box. Bottom: after the text is replaced with a much longer string, the yellow box widens to fit" style="display: block; margin: 0 auto; max-width: 100%;" />
  <figcaption style="text-align: center;">Figure 1: hi_short (top) and hi_long after replacing the text (bottom); the box is rebuilt around the new text</figcaption>
</figure>

#### wiggle: An Animated Combinator

```
fun wiggle(p :: Pict) :: Pict:
  animate(
    fun (n):
      let q = p.rotate(1/10 * math.sin(n * 2 * math.pi))
      overlay(p.ghost(), q.launder()).refocus(p),
  )
```

animate wraps "rotate over time" into an animated picture. p.ghost() holds the original space so the wiggle doesn't disturb the layout.

#### replace Preserves Layout

```
def cir_sq_tri = beside(~sep: 5, cir, sq, tri)
def cir_hi_sq_tri = cir_sq_tri.replace(sq, hilite(sq))
```

Only the middle square is replaced with a highlighted version; the circle and triangle stay where they were.

<figure>
  <img src="/images/articles/animated-picts-hybrid-dsl/replace-preserves-layout.png" alt="Two rows of a blue circle, green square, and pink triangle side by side; in the bottom row the square has a yellow border, and all three shapes sit in the same positions as in the top row" style="display: block; margin: 0 auto; max-width: 100%;" />
  <figcaption style="text-align: center;">Figure 2: cir_sq_tri (top) and cir_hi_sq_tri after replacing the square (bottom)</figcaption>
</figure>

#### magic_move + hilite

A school of fish (schools) is rearranged into a line with the leaders in front (leaders), and magic_move makes each fish swim from its old position to its new one. Wrapping both in hilite still works, showing that different operations compose freely.

#### Small-Step and Big-Step Evaluation

The steps recorded by eval_steps are applied in turn with wiggle and then morph: the next subexpression to evaluate wiggles first, then turns into its result. After each replacement, find_rebuilt locates the latest version of the subexpression, until the whole piece of code has turned into a fish.

## Discussion

### Hybrid DSLs in Practice

Shallow and deep embeddings aren't an either-or choice but a design spectrum:

- Shallow: easy to extend with new operations.
- Deep: easy to extend with new interpretations.
- Hybrid: combines both, balancing host-language flexibility with an analyzable DSL structure.

Through structural information, host-language functions, and dependencies, Pict lets new operations reveal their structure and take part in rebuilding.

The same design perspective appears in machine learning, data processing, and web frameworks, e.g., PyTorch, Spark, and React.

### Why Not Keep as Much Information as Possible?

Keeping more structural information supports more inspection and manipulation, but it also raises the cost of designing and maintaining the DSL:

- Implementation complexity: more structures and operation rules to define and maintain.
- Maintenance cost: when the host language or picture operations change, the corresponding structural information has to be updated too.
- Abstraction limits: requiring every operation to fit the DSL's structural representation may restrict the host language's flexibility.

So the paper's approach is to keep the original function-based abstraction and keep composing pictures in the host language, record only the structural information needed for finding, replacing, and rebuilding, and not try to represent the whole host language as a complete DSL.

### Discussion and Personal Observations

- Dependencies have to be declared correctly by DSL developers, which may add maintenance cost to custom operations.
- The paper is implemented in Rhombus / Racket; whether this hybrid design ports easily to other host languages is still worth exploring.
- It would be worth evaluating the DSL's actual effect on animation development speed, ease of use, and user understanding, and how it compares with existing animation tools.

## Conclusion & Future Directions

### Conclusion

The paper implements a picture abstraction that supports animation, Pict identity, and replacement.

The authors move from an early design that leaned on a shallow embedding to a hybrid design that combines host-language constructs with an enriched picture abstraction.

- Shallow: keeps the host language's functional abstraction and compositional flexibility.
- Deep: keeps the picture structure, supporting inspection, replacement, and rebuilding.

The paper argues that shallow and deep aren't an either-or choice but different points on a design spectrum.

### Future Work

The authors propose exploring how to quantify the expressiveness of embedded DSLs and how it relates to shallow and deep embeddings.

## Reading Notes

1. **Understanding shallow and deep embeddings**:
   I used to see shallow and deep as two separate ways to design a DSL, but this paper showed me they don't have to be mutually exclusive. You can keep the flexibility of host-language functions while adding structural information that supports program analysis, replacement, and rebuilding.

2. **How abstraction design relates to requirements**:
   At first Pict only needed a size and a drawing function, but once the requirements grew to finding and replacing internal pictures, it needed Identity, Children, Dependencies, and Rebuild. This made me see that how an abstraction is designed decides which operations it can support later, and that adding capabilities to an abstraction also adds maintenance cost.

3. **Further thoughts**:
   This hybrid DSL design could also apply to other systems:

   | Application area     | Related design idea                                                                          |
   | -------------------- | -------------------------------------------------------------------------------------------- |
   | UI frameworks        | Keep the component structure to support local updates and transformations                    |
   | Data visualization   | Keep the relationships between chart elements to support partial edits and animation         |
   | Educational software | Keep the structure of learning content and steps to support step-by-step presentation        |
   | Slide editors        | Give objects an identity so they can be recognized, replaced, and transitioned automatically |

   For example, a data structures and algorithms visualization platform shouldn't just show the final result; it should show how the data structure changes at each step. When designing a more flexible animation system, it's worth considering whether to keep the structural link between visual elements and their underlying data, so each component can be manipulated on its own.

4. **A tool for placing DSLs on the spectrum**:
   In their future work, the authors mention quantifying the expressiveness of embedded DSLs. Since shallow and deep form a spectrum, this could perhaps become an assessment tool that measures where a DSL sits on that spectrum, helping designers decide how much structural information to keep.

5. **Doubts about practicality**:
   Honestly, this feels like a lot of effort for very little. You spend a lot of time writing code just to produce one animation, when existing presentation software already ships with basic animation templates. On top of that, Rhombus has very few users and little material online, so even AI can't generate correct code for it.

[^1]: There are two boundaries for replacing inside a snapshot: replace the original animation's dependencies before the snapshot is taken, or limit replacement to the snapshot itself without reaching back into how the animation was built. The snapshot's rebuild_prompt option controls this; it defaults to #true, which limits replacement to within the snapshot boundary.
